// Hàm sinh đề Toán lớp 2. Mỗi hàm nhận bộ sinh số ngẫu nhiên r.
import { chon, nhap, docSo, soLanNho, soLanMuon } from './index.js';

const TEN = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Lan', 'Minh', 'Nam'];
const VAT = ['quyển vở', 'viên bi', 'bông hoa', 'cái kẹo', 'nhãn vở', 'que tính'];

// Cặp số cộng/trừ, có nhớ không quá một lượt.
function capCong(r, max = r.max) {
  for (;;) {
    const a = r.so(11, max - 12), b = r.so(2, max - a);
    if (soLanNho(a, b) <= 1) return [a, b];
  }
}
function capTru(r, max = r.max) {
  for (;;) {
    const a = r.so(20, max), b = r.so(2, a - 1);
    if (soLanMuon(a, b) <= 1) return [a, b];
  }
}

const giaiCong = (a, b) => `Đặt tính thẳng cột, cộng từ hàng đơn vị: ${a} + ${b} = ${a + b}.`;
const giaiTru = (a, b) => `Đặt tính thẳng cột, trừ từ hàng đơn vị: ${a} − ${b} = ${a - b}.`;

export const hamSinh = {
  docSo(r) {
    const n = r.so(101, 999);
    if (r() < 0.5) {
      return { cauHoi: `Viết số: “${docSo(n)}”.`, ...nhap(n), giaiThich: `“${docSo(n)}” viết là ${n}.` };
    }
    const dao = Number(String(n).split('').reverse().join(''));
    const sai = [n + 1, n - 10, dao, n + 100].filter(x => x !== n && x > 99 && x < 1000).slice(0, 3);
    return { cauHoi: `Số ${n} đọc là gì?`, ...chon(r, docSo(n), sai.map(docSo)), giaiThich: `${n} đọc là “${docSo(n)}”.` };
  },

  tronTram(r) {
    const dung = r.so(1, 9) * 100;
    return {
      cauHoi: 'Số nào là số tròn trăm?',
      ...chon(r, dung, [dung + 10, dung - 1, dung + 5]),
      giaiThich: `Số tròn trăm có hàng chục và hàng đơn vị đều là 0, ví dụ ${dung}.`
    };
  },

  lienTruocSau(r) {
    const n = r.so(10, r.max - 1), sau = r() < 0.5;
    const kq = sau ? n + 1 : n - 1;
    return {
      cauHoi: `Số liền ${sau ? 'sau' : 'trước'} của ${n} là số nào?`,
      ...nhap(kq),
      giaiThich: `Số liền ${sau ? 'sau' : 'trước'} của ${n} ${sau ? 'hơn' : 'kém'} ${n} một đơn vị, đó là ${kq}.`
    };
  },

  tongTramChuc(r) {
    const t = r.so(1, 9), c = r.so(1, 9), d = r.so(1, 9), n = t * 100 + c * 10 + d;
    return {
      cauHoi: `${t * 100} + ${c * 10} + ${d} = ?`,
      ...nhap(n),
      giaiThich: `${t} trăm, ${c} chục, ${d} đơn vị là số ${n}.`
    };
  },

  tiaSo(r) {
    const buoc = r.lay(r.max === 100 ? [1, 10] : [1, 10, 100]);
    const dau = buoc === 100 ? r.so(0, 4) * 100 : buoc === 10 ? r.so(0, r.max / 10 - 5) * 10 : r.so(1, r.max - 10);
    const an = r.so(1, 4);
    const kq = dau + an * buoc;
    return {
      cauHoi: 'Số nào đứng ở dấu ? trên tia số?',
      hinh: { loai: 'tiaSo', dau, buoc, an },
      ...nhap(kq),
      giaiThich: `Mỗi vạch hơn vạch trước ${buoc}, nên chỗ dấu ? là ${kq}.`
    };
  },

  soSanh(r) {
    const thap = r.max / 10, cao = r.max - 1;
    const a = r.so(thap + 9, cao - 9);
    const b = r.lay([a, a + r.so(1, 9), a - r.so(1, 9), r.so(thap, cao), r.so(thap, cao)]);
    const dau = a > b ? '>' : a < b ? '<' : '=';
    return {
      cauHoi: `Điền dấu >, < hoặc =: ${a} … ${b}`,
      ...chon(r, dau, ['>', '<', '=']),
      giaiThich: `So từ hàng cao nhất trước, rồi đến các hàng sau: ${a} ${dau} ${b}.`
    };
  },

  lonNhatBeNhat(r) {
    const ds = r.khacNhau(4, r.max / 10, r.max - 1), lon = r() < 0.5;
    const kq = lon ? Math.max(...ds) : Math.min(...ds);
    return {
      cauHoi: `Số ${lon ? 'lớn' : 'bé'} nhất trong các số ${ds.join(', ')} là số nào?`,
      ...chon(r, kq, ds),
      giaiThich: `So từ hàng cao nhất trước, rồi đến các hàng sau. ${kq} là số ${lon ? 'lớn' : 'bé'} nhất.`
    };
  },

  sapXep(r) {
    const ds = r.khacNhau(4, r.max / 10, r.max - 1), tang = r() < 0.5;
    const dung = [...ds].sort((a, b) => (tang ? a - b : b - a));
    const doi = i => { const k = [...dung]; [k[i], k[i + 1]] = [k[i + 1], k[i]]; return k.join(', '); };
    return {
      cauHoi: `Dãy nào xếp các số theo thứ tự từ ${tang ? 'bé đến lớn' : 'lớn đến bé'}?`,
      ...chon(r, dung.join(', '), [doi(0), doi(1), doi(2)]),
      giaiThich: `Thứ tự đúng là ${dung.join(', ')}.`
    };
  },

  uocLuongChuc(r) {
    const n = r.so(2, 6) * 10 + r.lay([-2, -1, 0, 1, 2]);
    const gan = Math.round(n / 10) * 10;
    return {
      cauHoi: 'Không đếm từng chấm, hãy đoán: có khoảng bao nhiêu chấm? (Mỗi khung đầy có 10 chấm.)',
      hinh: { loai: 'cham', n },
      ...chon(r, gan, [gan - 10, gan + 10, gan + 20]),
      giaiThich: `Đếm theo từng chục: có ${n} chấm, tức khoảng ${gan}.`
    };
  },

  thanhPhanCongTru(r) {
    const cong = r() < 0.5;
    const [a, b] = cong ? capCong(r, 100) : capTru(r, 100);
    const kq = cong ? a + b : a - b;
    const ten = cong ? ['số hạng', 'số hạng', 'tổng'] : ['số bị trừ', 'số trừ', 'hiệu'];
    const i = cong ? r.lay([0, 2]) : r.so(0, 2);
    const so = [a, b, kq][i];
    const sai = ['số hạng', 'tổng', 'số bị trừ', 'số trừ', 'hiệu'].filter(x => x !== ten[i]);
    // Nếu số được hỏi xuất hiện hai lần thì nói rõ vị trí.
    const viTri = [a, b, kq].filter(x => x === so).length > 1 ? [' đứng trước dấu tính', ' đứng sau dấu tính', ' đứng sau dấu ='][i] : '';
    return {
      cauHoi: `Trong phép tính ${a} ${cong ? '+' : '−'} ${b} = ${kq}, số ${so}${viTri} gọi là gì?`,
      ...chon(r, ten[i], r.tron(sai).slice(0, 3)),
      giaiThich: cong ? 'Số hạng + số hạng = tổng.' : 'Số bị trừ − số trừ = hiệu.'
    };
  },

  cong(r) {
    const [a, b] = capCong(r, r.max === 100 ? 100 : r.lay([100, 1000]));
    return { cauHoi: `${a} + ${b} = ?`, ...nhap(a + b), giaiThich: giaiCong(a, b) };
  },

  tru(r) {
    const [a, b] = capTru(r, r.max === 100 ? 100 : r.lay([100, 1000]));
    return { cauHoi: `${a} − ${b} = ?`, ...nhap(a - b), giaiThich: giaiTru(a, b) };
  },

  haiDau(r) {
    for (;;) {
      const a = r.so(20, 90), b = r.so(2, 40), c = r.so(2, 40);
      const d1 = r.lay(['+', '−']), d2 = r.lay(['+', '−']);
      const giua = d1 === '+' ? a + b : a - b;
      const kq = d2 === '+' ? giua + c : giua - c;
      const nho1 = d1 === '+' ? soLanNho(a, b) : soLanMuon(a, b);
      if (giua < 0 || kq < 0 || kq > 100 || nho1 > 1) continue;
      if ((d2 === '+' ? soLanNho(giua, c) : soLanMuon(giua, c)) > 1) continue;
      return {
        cauHoi: `${a} ${d1} ${b} ${d2} ${c} = ?`,
        ...nhap(kq),
        giaiThich: `Tính từ trái sang phải: ${a} ${d1} ${b} = ${giua}, rồi ${giua} ${d2} ${c} = ${kq}.`
      };
    }
  },

  yNghiaNhan(r) {
    const a = r.lay([2, 5]), n = r.so(3, 6);
    const tong = Array(n).fill(a).join(' + ');
    return {
      cauHoi: `${tong} viết thành phép nhân nào?`,
      ...chon(r, `${a} × ${n}`, [`${a} × ${n - 1}`, `${a} × ${n + 1}`, `${a} + ${n}`]),
      giaiThich: `Số ${a} được lấy ${n} lần nên viết là ${a} × ${n} = ${a * n}.`
    };
  },

  thanhPhanNhanChia(r) {
    const nhan = r() < 0.5, a = r.lay([2, 5]), b = r.so(3, 9);
    const so = nhan ? [a, b, a * b] : [a * b, a, b];
    const ten = nhan ? ['thừa số', 'thừa số', 'tích'] : ['số bị chia', 'số chia', 'thương'];
    const i = nhan ? r.lay([0, 2]) : r.so(0, 2);
    const viTri = so.filter(x => x === so[i]).length > 1 ? [' đứng trước dấu tính', ' đứng sau dấu tính', ' đứng sau dấu ='][i] : '';
    const sai = ['thừa số', 'tích', 'số bị chia', 'số chia', 'thương'].filter(x => x !== ten[i]);
    return {
      cauHoi: `Trong phép tính ${so[0]} ${nhan ? '×' : ':'} ${so[1]} = ${so[2]}, số ${so[i]}${viTri} gọi là gì?`,
      ...chon(r, ten[i], r.tron(sai).slice(0, 3)),
      giaiThich: nhan ? 'Thừa số × thừa số = tích.' : 'Số bị chia : số chia = thương.'
    };
  },

  bangNhan(r) {
    const a = r.lay([2, 5]), b = r.so(1, 10);
    return { cauHoi: `${a} × ${b} = ?`, ...nhap(a * b), giaiThich: `Bảng nhân ${a}: ${a} × ${b} = ${a * b}.` };
  },

  bangChia(r) {
    const a = r.lay([2, 5]), b = r.so(1, 10);
    return { cauHoi: `${a * b} : ${a} = ?`, ...nhap(b), giaiThich: `Vì ${a} × ${b} = ${a * b} nên ${a * b} : ${a} = ${b}.` };
  },

  nham20(r) {
    if (r() < 0.5) {
      const a = r.so(2, 9), b = r.so(2, 9);
      return { cauHoi: `Nhẩm: ${a} + ${b} = ?`, ...nhap(a + b), giaiThich: `${a} + ${b} = ${a + b}.` };
    }
    const a = r.so(11, 18), b = r.so(2, 9);
    return { cauHoi: `Nhẩm: ${a} − ${b} = ?`, ...nhap(a - b), giaiThich: `${a} − ${b} = ${a - b}.` };
  },

  nhamTron(r) {
    const don = r.max === 100 ? 10 : r.lay([10, 100]), cong = r() < 0.5;
    const x = r.so(2, 8), y = cong ? r.so(1, 9 - x + 1) : r.so(1, x - 1);
    const a = x * don, b = y * don, kq = cong ? a + b : a - b;
    const hang = don === 10 ? 'chục' : 'trăm';
    return {
      cauHoi: `Nhẩm: ${a} ${cong ? '+' : '−'} ${b} = ?`,
      ...nhap(kq),
      giaiThich: `${x} ${hang} ${cong ? '+' : '−'} ${y} ${hang} = ${kq / don} ${hang}, tức là ${kq}.`
    };
  },

  loiVanCongTru(r) {
    const [ten, ban] = r.tron(TEN), vat = r.lay(VAT), kieu = r.lay(['them', 'bot', 'nhieuHon', 'itHon']);
    const tang = kieu === 'them' || kieu === 'nhieuHon';
    const [a, b] = tang ? capCong(r, 100) : capTru(r, 100);
    const kq = tang ? a + b : a - b;
    const de = {
      them: `${ten} có ${a} ${vat}, được cho thêm ${b} ${vat}. Hỏi ${ten} có tất cả bao nhiêu ${vat}?`,
      bot: `${ten} có ${a} ${vat}, đã cho bạn ${b} ${vat}. Hỏi ${ten} còn lại bao nhiêu ${vat}?`,
      nhieuHon: `${ten} có ${a} ${vat}. ${ban} có nhiều hơn ${ten} ${b} ${vat}. Hỏi ${ban} có bao nhiêu ${vat}?`,
      itHon: `${ten} có ${a} ${vat}. ${ban} có ít hơn ${ten} ${b} ${vat}. Hỏi ${ban} có bao nhiêu ${vat}?`
    }[kieu];
    return { cauHoi: de, ...nhap(kq), giaiThich: `Phép tính: ${a} ${tang ? '+' : '−'} ${b} = ${kq} (${vat}).` };
  },

  loiVanNhanChia(r) {
    const vat = r.lay(VAT), moi = r.lay([2, 5]), so = r.so(2, 10);
    if (r() < 0.5) {
      return {
        cauHoi: `Mỗi hộp có ${moi} ${vat}. Hỏi ${so} hộp như thế có bao nhiêu ${vat}?`,
        ...nhap(moi * so),
        giaiThich: `Phép tính: ${moi} × ${so} = ${moi * so} (${vat}).`
      };
    }
    return {
      cauHoi: `Chia đều ${moi * so} ${vat} cho ${moi} bạn. Hỏi mỗi bạn được bao nhiêu ${vat}?`,
      ...nhap(so),
      giaiThich: `Phép tính: ${moi * so} : ${moi} = ${so} (${vat}).`
    };
  },

  duong(r) {
    const TEN_HINH = { diem: 'Điểm', doan: 'Đoạn thẳng', cong: 'Đường cong', thang: 'Đường thẳng', gapKhuc: 'Đường gấp khúc' };
    const k = r.lay(Object.keys(TEN_HINH));
    const sai = r.tron(Object.keys(TEN_HINH).filter(x => x !== k)).slice(0, 3);
    return {
      cauHoi: 'Hình bên dưới là gì?',
      hinh: { loai: 'duong', kieu: k },
      ...chon(r, TEN_HINH[k], sai.map(x => TEN_HINH[x])),
      giaiThich: `Đây là ${TEN_HINH[k].toLowerCase()}. Đoạn thẳng có hai đầu mút; đường thẳng kéo dài mãi về hai phía.`
    };
  },

  thangHang(r) {
    const thang = r() < 0.5;
    return {
      cauHoi: 'Ba điểm A, B, C có thẳng hàng không?',
      hinh: { loai: 'baDiem', thang, doc: r.so(-30, 30) },
      ...chon(r, thang ? 'Có' : 'Không', ['Có', 'Không']),
      giaiThich: thang ? 'Ba điểm cùng nằm trên một đường thẳng nên thẳng hàng.' : 'Điểm B lệch khỏi đường thẳng đi qua A và C.'
    };
  },

  tuGiac(r) {
    const n = r.lay([0, 3, 4, 4]);
    const ten = { 0: 'Hình tròn', 3: 'Hình tam giác', 4: 'Hình tứ giác' };
    return {
      cauHoi: 'Đây là hình gì?',
      hinh: { loai: 'daGiac', n, lech: [r.so(0, 25), r.so(0, 25), r.so(0, 25), r.so(0, 25)] },
      ...chon(r, ten[n], Object.values(ten)),
      giaiThich: 'Hình tứ giác có 4 cạnh, hình tam giác có 3 cạnh, hình tròn không có cạnh thẳng.'
    };
  },

  khoi(r) {
    const DO_VAT = [['lon sữa đặc', 'Khối trụ'], ['quả bóng', 'Khối cầu'], ['viên bi', 'Khối cầu'], ['ống bơ', 'Khối trụ']];
    if (r() < 0.5) {
      const [vat, khoi] = r.lay(DO_VAT);
      return {
        cauHoi: `${vat[0].toUpperCase() + vat.slice(1)} có dạng khối gì?`,
        ...chon(r, khoi, ['Khối trụ', 'Khối cầu']),
        giaiThich: 'Khối cầu tròn đều mọi phía. Khối trụ có hai mặt đáy tròn, phẳng.'
      };
    }
    const k = r.lay(['tru', 'cau']);
    return {
      cauHoi: 'Đây là khối gì?',
      hinh: { loai: 'khoi', kieu: k },
      ...chon(r, k === 'tru' ? 'Khối trụ' : 'Khối cầu', ['Khối trụ', 'Khối cầu']),
      giaiThich: 'Khối cầu tròn đều mọi phía. Khối trụ có hai mặt đáy tròn, phẳng.'
    };
  },

  doiDoDai(r) {
    const [lon, nho, he] = r.lay([['dm', 'cm', 10], ['m', 'dm', 10], ['m', 'cm', 100], ['km', 'm', 1000]]);
    const n = he === 1000 ? 1 : r.so(1, 9);
    return {
      cauHoi: `${n} ${lon} = … ${nho}`,
      ...nhap(n * he),
      giaiThich: `1 ${lon} = ${he} ${nho}, nên ${n} ${lon} = ${n * he} ${nho}.`
    };
  },

  gapKhuc(r) {
    const canh = [r.so(2, 9), r.so(2, 9), r.so(2, 9)];
    const tong = canh[0] + canh[1] + canh[2];
    return {
      cauHoi: 'Tính độ dài đường gấp khúc (đơn vị: cm).',
      hinh: { loai: 'gapKhuc', canh },
      ...nhap(tong),
      giaiThich: `Cộng độ dài các đoạn: ${canh.join(' + ')} = ${tong} (cm).`
    };
  },

  kgLit(r) {
    const dv = r.lay(['kg', 'l']), cong = r() < 0.5;
    const [a, b] = cong ? capCong(r, 100) : capTru(r, 100);
    const kq = cong ? a + b : a - b;
    return {
      cauHoi: `${a} ${dv} ${cong ? '+' : '−'} ${b} ${dv} = … ${dv}`,
      ...nhap(kq),
      giaiThich: `Tính như với số, rồi viết đơn vị ${dv}: ${kq} ${dv}.`
    };
  },

  nangNhe(r) {
    const [a, b] = r.tron(['quả táo', 'quả cam', 'hộp bút', 'quyển sách', 'gấu bông']);
    const aNang = r() < 0.5, hoiNang = r() < 0.5;
    const dung = aNang === hoiNang ? a : b;
    const hoa = x => x[0].toUpperCase() + x.slice(1);
    return {
      cauHoi: `Nhìn cân thăng bằng: vật nào ${hoiNang ? 'nặng' : 'nhẹ'} hơn?`,
      hinh: { loai: 'can', trai: a, phai: b, traiNang: aNang },
      ...chon(r, hoa(dung), [hoa(a), hoa(b)]),
      giaiThich: 'Đĩa cân bên nào thấp hơn thì vật bên đó nặng hơn.'
    };
  },

  uocLuongDo(r) {
    const [hoi, dung, sai] = r.lay([
      ['Cửa ra vào lớp học cao khoảng', '2 m', ['2 cm', '2 dm', '2 km']],
      ['Bút chì dài khoảng', '15 cm', ['15 m', '15 km', '1 cm']],
      ['Cột cờ ở sân trường cao khoảng', '6 m', ['6 cm', '6 km', '6 dm']],
      ['Một bạn lớp 2 cân nặng khoảng', '25 kg', ['2 kg', '200 kg', '500 kg']],
      ['Xô nước đựng được khoảng', '10 l', ['1000 l', '500 l', '900 l']],
      ['Quãng đường từ tỉnh này sang tỉnh khác dài khoảng', '100 km', ['100 cm', '100 dm', '100 m']]
    ]);
    return { cauHoi: `${hoi}:`, ...chon(r, dung, sai), giaiThich: `${hoi} ${dung}.` };
  },

  ngayGio(r) {
    const k = r.so(0, 3);
    if (k === 0) return { cauHoi: 'Một ngày có bao nhiêu giờ?', ...nhap(24), giaiThich: 'Một ngày có 24 giờ.' };
    if (k === 1) return { cauHoi: 'Một giờ có bao nhiêu phút?', ...nhap(60), giaiThich: 'Một giờ có 60 phút.' };
    const thang = r.lay([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    const soNgay = [4, 6, 9, 11].includes(thang) ? 30 : 31;
    return {
      cauHoi: `Tháng ${thang} có bao nhiêu ngày?`,
      ...nhap(soNgay),
      giaiThich: `Tháng ${thang} có ${soNgay} ngày. Có thể đếm trên nắm tay để nhớ.`
    };
  },

  xemLich(r) {
    const thu = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'];
    const thang = r.lay([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    const soNgay = [4, 6, 9, 11].includes(thang) ? 30 : 31;
    const lech = r.so(0, 6), ngay = r.so(1, soNgay);
    const dung = thu[(lech + ngay - 1) % 7];
    return {
      cauHoi: `Xem tờ lịch: ngày ${ngay} tháng ${thang} là thứ mấy?`,
      hinh: { loai: 'lich', thang, lech, soNgay },
      ...chon(r, dung, r.tron(thu.filter(x => x !== dung)).slice(0, 3)),
      giaiThich: `Tìm số ${ngay} rồi dóng thẳng lên đầu cột: đó là ${dung}.`
    };
  },

  dongHo(r) {
    const gio = r.so(1, 12), phut = r.lay([15, 30]);
    const ghi = (g, p) => `${g} giờ ${p} phút`;
    const sau = gio % 12 + 1;
    return {
      cauHoi: 'Đồng hồ chỉ mấy giờ?',
      hinh: { loai: 'dongHo', gio, phut },
      ...chon(r, ghi(gio, phut), [ghi(gio, phut === 15 ? 30 : 15), ghi(sau, phut), ghi(phut === 15 ? 3 : 6, gio * 5 % 60)]),
      giaiThich: `Kim ngắn vừa qua số ${gio}, kim dài chỉ số ${phut / 5}: ${ghi(gio, phut)}.`
    };
  },

  tien(r) {
    let to;
    do to = Array.from({ length: r.so(2, 3) }, () => r.lay([100, 200, 500]));
    while (to.reduce((s, x) => s + x, 0) > 1000);
    const tong = to.reduce((s, x) => s + x, 0);
    return {
      cauHoi: 'Có tất cả bao nhiêu đồng?',
      hinh: { loai: 'tien', to },
      ...nhap(tong),
      giaiThich: `${to.join(' + ')} = ${tong} (đồng).`
    };
  },

  kiemDem(r) {
    const LOAI = [['🍎', 'quả táo'], ['🌼', 'bông hoa'], ['⭐', 'ngôi sao'], ['🐟', 'con cá']];
    const [x, y] = r.tron(LOAI), m = r.so(3, 7), n = r.so(3, 7);
    return {
      cauHoi: `Đếm xem có bao nhiêu ${x[1]}.`,
      hinh: { loai: 'nhom', ds: r.tron([...Array(m).fill(x[0]), ...Array(n).fill(y[0])]) },
      ...nhap(m),
      giaiThich: `Đánh dấu từng ${x[1]} khi đếm: có ${m}.`
    };
  },

  bieuDoTranh(r) {
    const ban = r.tron(TEN).slice(0, 3), so = r.khacNhau(3, 2, 8);
    const hinh = { loai: 'bieuDo', hang: ban.map((ten, i) => ({ ten, so: so[i] })) };
    const chung = { hinh };
    const k = r.so(0, 2);
    if (k === 0) {
      return { ...chung, cauHoi: `Biểu đồ số hoa mỗi bạn hái được. ${ban[0]} hái được mấy bông?`, ...nhap(so[0]), giaiThich: `Hàng của ${ban[0]} có ${so[0]} bông hoa.` };
    }
    if (k === 1) {
      const ten = ban[so.indexOf(Math.max(...so))];
      return { ...chung, cauHoi: 'Biểu đồ số hoa mỗi bạn hái được. Ai hái được nhiều hoa nhất?', ...chon(r, ten, ban), giaiThich: `Hàng của ${ten} dài nhất.` };
    }
    const hieu = Math.abs(so[0] - so[1]);
    const [nhieu, it] = so[0] > so[1] ? [0, 1] : [1, 0];
    return { ...chung, cauHoi: `Biểu đồ số hoa mỗi bạn hái được. ${ban[nhieu]} hái nhiều hơn ${ban[it]} mấy bông?`, ...nhap(hieu), giaiThich: `${so[nhieu]} − ${so[it]} = ${hieu} (bông).` };
  },

  khaNang(r) {
    const mau = r.lay(['đỏ', 'xanh']), khac = mau === 'đỏ' ? 'xanh' : 'đỏ';
    const k = r.lay(['chac', 'coThe', 'khong']);
    const n = r.so(3, 6);
    const trong = k === 'chac' ? Array(n).fill(mau) : k === 'khong' ? Array(n).fill(khac) : r.tron([mau, khac, ...Array(n - 2).fill(khac)]);
    const dung = { chac: 'Chắc chắn', coThe: 'Có thể', khong: 'Không thể' }[k];
    return {
      cauHoi: `Nhắm mắt lấy 1 quả bóng trong hộp. Em lấy được bóng ${mau}: điều này chắc chắn, có thể hay không thể xảy ra?`,
      hinh: { loai: 'hopBong', bong: trong },
      ...chon(r, dung, ['Chắc chắn', 'Có thể', 'Không thể']),
      giaiThich: { chac: `Hộp chỉ có bóng ${mau}.`, coThe: 'Hộp có cả hai màu, nên lấy được hay không là tuỳ.', khong: `Hộp không có bóng ${mau} nào.` }[k]
    };
  }
};
