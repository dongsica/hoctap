// Toán lớp 3–5: tính lại đáp án độc lập từ đề bài và hình.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hamSinh as l1 } from '../js/math/lop1.js';
import { hamSinh as l3 } from '../js/math/lop3.js';
import { hamSinh as l4 } from '../js/math/lop4.js';
import { hamSinh as l5 } from '../js/math/lop5.js';
import { taoCau } from '../js/session.js';
import { docSo } from '../js/math/index.js';
import { veHinh } from '../js/figures.js';

const bo = s => String(s).replace(/(\d)\u00a0(?=\d)/g, '$1');
// Giá trị của một lựa chọn: số, số thập phân dấu phẩy hoặc phân số.
const gt = s => {
  const t = bo(s).replace(',', '.');
  const [a, b] = t.split('/');
  return b ? Number(a) / Number(b) : Number(t);
};
// Mọi số trong đề (đã gộp nhóm chữ số, đổi dấu phẩy thập phân).
const so = c => (bo(c.cauHoi).match(/\d+(,\d+)?/g) || []).map(x => Number(x.replace(',', '.')));
const dung = c => (c.kieu === 'so' ? c.dapAn : c.luaChon[c.dapAn]);
const bang = (c, v) => assert.ok(Math.abs(gt(dung(c)) - v) < 1e-7, `mong ${v}, được ${dung(c)}`);
const tong = a => a.reduce((x, y) => x + y, 0);

// Tính biểu thức có ngoặc, nhân chia trước.
function tinh(s) {
  const bt = bo(s).replace(/(\d),(\d)/g, '$1.$2').replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-');
  assert.match(bt, /^[\d.+*/()\- ]+$/, s);
  return Function(`return ${bt}`)();
}
const veTrai = c => c.cauHoi.replace(/^(Tính thuận tiện|Tính nhẩm|Tính): /, '').split('=')[0];
const phepTinh = c => bang(c, tinh(veTrai(c)));
const ps = c => {
  const [a, b, x, y] = so({ cauHoi: c.cauHoi.replace(/\//g, ' ') });
  return [a / b, x / y];
};
const dauCua = (a, b) => (Math.abs(a - b) < 1e-9 ? '=' : a > b ? '>' : '<');
const lamTron = he => c => bang(c, Math.round(so(c)[0] / he) * he);
const HE = { 'mm²': 1, 'cm²': 100, 'dm²': 1e4, 'm²': 1e6, mm: 1, cm: 10, m: 1000, km: 1e6, g: 1, kg: 1000, yến: 1e4, tạ: 1e5, tấn: 1e6, ml: 1, l: 1000, phút: 1, giờ: 60, 'cm³': 1, 'dm³': 1e3, 'm³': 1e6 };
const doi = c => {
  const [, n, lon, nho] = c.cauHoi.match(/(\d+) (\S+) = … (\S+)/);
  bang(c, (Number(n) * HE[lon]) / HE[nho]);
};
const tenGoc = d => (d < 90 ? 'Góc nhọn' : d === 90 ? 'Góc vuông' : d < 180 ? 'Góc tù' : 'Góc bẹt');

const nhomSo = c => c.hinh.ds.length;
const KIEM = {
  1: {
    cong10: phepTinh, tru10: phepTinh, cong100: phepTinh, tru100: phepTinh, tronChuc: phepTinh, haiDau: phepTinh,
    dem10: c => bang(c, nhomSo(c)),
    soSanh10: c => assert.equal(dung(c), dauCua(...so(c))),
    soSanh100: c => assert.equal(dung(c), dauCua(...so(c))),
    tachGop: c => { const [t, a] = so(c); bang(c, t - a); },
    lonBe10: c => bang(c, c.cauHoi.includes('lớn') ? Math.max(...so(c)) : Math.min(...so(c))),
    hinhPhang: c => assert.equal(dung(c), { vuong: 'Hình vuông', tron: 'Hình tròn', tamGiac: 'Hình tam giác', chuNhat: 'Hình chữ nhật' }[c.hinh.kieu]),
    khoiHop: c => assert.equal(dung(c), c.hinh.kieu === 'hop' ? 'Khối hộp chữ nhật' : 'Khối lập phương'),
    viTri(c) {
      const i = c.cauHoi.includes('trái') ? 0 : c.cauHoi.includes('giữa') ? 1 : 2;
      assert.equal(dung(c), { '🐱': 'Con mèo', '🐶': 'Con chó', '🐰': 'Con thỏ', '🐷': 'Con lợn', '🦆': 'Con vịt' }[c.hinh.ds[i]]);
    },
    daiNgan: c => assert.equal(dung(c), (c.hinh.a > c.hinh.b) === c.cauHoi.includes('dài') ? 'Băng màu tím' : 'Băng màu cam'),
    chucDonVi: c => { const [a, b] = so(c); bang(c, a + b); },
    docSo100(c) {
      if (c.kieu === 'so') assert.equal(docSo(c.dapAn), c.cauHoi.match(/“(.+)”/)[1]);
      else assert.equal(dung(c), docSo(so(c)[0]));
    },
    loiVan: c => { const [a, b] = so(c); bang(c, c.cauHoi.includes('thêm') ? a + b : a - b); assert.ok(c.dapAn >= 0 && c.dapAn <= 10); },
    doDaiCm: c => bang(c, c.hinh.dai),
    gioDung: c => { assert.equal(c.hinh.phut, 0); assert.equal(dung(c), `${c.hinh.gio} giờ`); },
    tuanLe(c) {
      const thu = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'];
      const [, huong, goc] = c.cauHoi.match(/liền (sau|trước) (.+) là/);
      assert.equal(dung(c).toLowerCase(), thu[(thu.indexOf(goc) + (huong === 'sau' ? 1 : 6)) % 7].toLowerCase());
    }
  },
  3: {
    bangNhan: phepTinh, bangChia: phepTinh, nhanMotChuSo: phepTinh, chiaMotChuSo: phepTinh, bieuThuc: phepTinh, congTruLon: phepTinh,
    chiaDu: c => { const [a, b] = so(c); bang(c, a % b); },
    timThanhPhan(c) {
      const [ve, kq] = c.cauHoi.replace('Tìm số thích hợp: ', '').split('=');
      assert.equal(tinh(ve.replace('?', c.dapAn)), Number(kq));
    },
    gapGiam: c => { const [a, k] = so(c).slice(-2); bang(c, c.cauHoi.startsWith('Gấp') ? a * k : a / k); },
    motPhan: c => { const [, n, t] = so(c); bang(c, t / n); },
    hinhPhanSo: c => bang(c, c.hinh.tu / c.hinh.mau),
    doiDoLuong: doi,
    gocVuong: c => assert.equal(dung(c), c.hinh.soDo === 90 ? 'Góc vuông' : 'Góc không vuông'),
    giaiHaiBuoc: c => { const [hop, moi, bot] = so(c); bang(c, hop * moi - bot); },
    cauTaoSo: c => bang(c, tong(so(c))),
    soSanhLon: c => bang(c, c.cauHoi.includes('lớn') ? Math.max(...so(c)) : Math.min(...so(c))),
    lamTron(c) {
      const he = { chục: 10, trăm: 100, nghìn: 1000 }[c.cauHoi.match(/hàng (\S+) được/)[1]];
      lamTron(he)(c);
    },
    chuVi: c => { const [a, b] = so(c); bang(c, c.cauHoi.startsWith('Hình vuông') ? 4 * a : 2 * (a + b)); },
    dienTich: c => { const [a, b] = so(c); bang(c, c.cauHoi.startsWith('Hình vuông') ? a * a : a * b); },
    xemGio: c => assert.equal(dung(c), `${c.hinh.gio} giờ ${c.hinh.phut} phút`),
    muaHang: c => { const [gia, n, dua] = so(c); bang(c, dua - gia * n); },
    bangSoLieu(c) {
      const { ten, gia } = c.hinh;
      if (c.cauHoi.includes('nhất')) assert.equal(dung(c), ten[gia.indexOf(Math.max(...gia))]);
      else if (c.cauHoi.includes('Cả bốn')) bang(c, tong(gia));
      else bang(c, gia[ten.findIndex(t => c.cauHoi.includes(t + ' trồng'))]);
    },
    dongXu(c) {
      const mong = /sấp hoặc/.test(c.cauHoi) ? 'Chắc chắn' : /7 chấm/.test(c.cauHoi) ? 'Không thể' : 'Có thể';
      assert.equal(dung(c), mong);
    }
  },
  4: {
    congTruNhieuChuSo: phepTinh, nhanHaiChuSo: phepTinh, chiaHaiChuSo: phepTinh, tinhThuanTien: phepTinh,
    giaTriChuSo(c) {
      const [n, cs] = so(c), s = String(n);
      bang(c, cs * 10 ** (s.length - 1 - s.indexOf(String(cs))));
    },
    chanLe(c) {
      const mong = c.cauHoi.includes('chẵn') ? 0 : 1;
      assert.deepEqual(c.luaChon.filter(x => gt(x) % 2 === mong), [dung(c)]);
    },
    lamTronLon(c) {
      const he = { nghìn: 1000, 'chục nghìn': 10000, 'trăm nghìn': 100000 }[c.cauHoi.match(/đến hàng (.+)\./)[1]];
      lamTron(he)(c);
    },
    trungBinhCong: c => { const ds = so(c); assert.ok(ds.every(x => x > 0)); bang(c, tong(ds) / ds.length); },
    bieuThucChu(c) {
      const [, a, b, bt] = c.cauHoi.match(/a = (\d+), b = (\d+) thì giá trị của biểu thức (.+) là/);
      bang(c, tinh(bt.replace(/a/g, a).replace(/b/g, b)));
    },
    tongHieu: c => { const [t, h] = so(c); bang(c, c.cauHoi.includes('Số lớn') ? (t + h) / 2 : (t - h) / 2); },
    rutVeDonVi: c => { const [n, l, m] = so(c); bang(c, (l / n) * m); },
    goc: c => { assert.equal(so(c)[0], c.hinh.soDo); assert.equal(dung(c), tenGoc(c.hinh.soDo)); },
    vuongGocSongSong(c) {
      const [, a, b] = c.cauHoi.match(/cạnh (\S+) và (\S+) thế/);
      assert.equal(dung(c), [...a].some(x => b.includes(x)) ? 'Vuông góc' : 'Song song');
    },
    doiKhoiLuong: doi, doiDienTich: doi,
    theKi: c => bang(c, Math.ceil(so(c)[0] / 100)),
    bieuDoCot: c => bang(c, tong(c.hinh.gia) / c.hinh.gia.length),
    rutGon: c => { const [a, b] = so({ cauHoi: c.cauHoi.replace('/', ' ') }); bang(c, a / b); },
    soSanhPhanSo: c => assert.equal(dung(c), dauCua(...ps(c))),
    congTruPhanSo(c) { const [x, y] = ps(c); bang(c, c.cauHoi.includes('+') ? x + y : x - y); assert.ok(gt(dung(c)) > 0); },
    nhanChiaPhanSo(c) { const [x, y] = ps(c); bang(c, c.cauHoi.includes('×') ? x * y : x / y); },
    phanSoCuaSo: c => { const [t, a, b] = so({ cauHoi: c.cauHoi.replace('/', ' ') }); bang(c, (t * a) / b); },
    binhHanhThoi: c => assert.equal(dung(c), /ba cạnh/.test(c.cauHoi) ? 'Hình tam giác' : /bốn cạnh bằng nhau/.test(c.cauHoi) ? 'Hình thoi' : 'Hình bình hành')
  },
  5: {
    congTruThapPhan: phepTinh, nhanThapPhan: phepTinh, chiaThapPhan: phepTinh, nhanNham: phepTinh,
    phanSoThapPhan: c => { const [a, b] = so({ cauHoi: c.cauHoi.replace('/', ' ') }); bang(c, a / b); },
    honSo: c => { const [n, a, b] = so({ cauHoi: c.cauHoi.replace('/', ' ') }); bang(c, n + a / b); },
    hangThapPhan(c) {
      const [, s, cs] = c.cauHoi.match(/số (\S+), chữ số (\d)/), [nguyen, le = ''] = s.split(',');
      const ten = { 2: 'trăm', 1: 'chục', 0: 'đơn vị', '-1': 'phần mười', '-2': 'phần trăm' };
      const i = nguyen.indexOf(cs);
      assert.equal(dung(c), ten[i >= 0 ? nguyen.length - 1 - i : -1 - le.indexOf(cs)]);
    },
    soSanhThapPhan: c => assert.equal(dung(c), dauCua(...so(c))),
    lamTronThapPhan(c) { const h = c.cauHoi.includes('phần mười') ? 10 : 1; bang(c, Math.round(so(c)[0] * h + 1e-9) / h); },
    tongTiSo(c) {
      const [t, a, b] = so({ cauHoi: c.cauHoi.replace('/', ' ') });
      bang(c, (t / (a + b)) * (c.cauHoi.includes('số lớn.') ? b : a));
    },
    tiSoPhanTram: c => { const [t, n] = so(c); bang(c, (n / t) * 100); },
    phanTramCuaSo: c => { const [p, n] = so(c); bang(c, (n * p) / 100); },
    tamGiacThang(c) { const d = so(c); bang(c, c.cauHoi.startsWith('Hình thang') ? ((d[0] + d[1]) * d[2]) / 2 : (d[0] * d[1]) / 2); },
    hinhTron(c) { const [k] = so(c); bang(c, c.cauHoi.includes('Diện tích') ? 3.14 * k * k : 3.14 * 2 * k); },
    theTich: c => { const [a, b, h] = so(c); bang(c, c.cauHoi.startsWith('Hình lập') ? a ** 3 : a * b * h); },
    xungQuanh: c => { const [a, b, h] = so(c); bang(c, 2 * (a + b) * h); },
    doiTheTich: doi,
    chuyenDong(c) {
      const [a, b] = so(c);
      bang(c, /Đi hết mấy giờ/.test(c.cauHoi) || c.cauHoi.startsWith('Ô tô') ? a / b : a * b);
    },
    tiLeBanDo: c => { const [, he, cm] = so(c); bang(c, (cm * he) / 100); },
    bieuDoQuat(c) {
      const { ten, gia } = c.hinh;
      assert.equal(tong(gia), 100);
      bang(c, (so(c)[0] * gia[ten.findIndex(t => c.cauHoi.includes(t.toLowerCase() + '?'))]) / 100);
    },
    tiSoTungXu: c => { const [n, k] = so(c); bang(c, k / n); }
  }
};

for (const [lop, ham] of Object.entries({ 1: l1, 3: l3, 4: l4, 5: l5 })) {
  const { dang } = JSON.parse(readFileSync(new URL(`../data/toan/lop-${lop}.json`, import.meta.url)));
  test(`lớp ${lop}: mỗi dạng có hàm sinh và có kiểm tra`, () => {
    assert.deepEqual(dang.map(d => d.hamSinh).sort(), Object.keys(ham).sort());
    assert.deepEqual(Object.keys(KIEM[lop]).sort(), Object.keys(ham).sort());
  });
  for (const d of dang) {
    test(`lớp ${lop} · ${d.ten}: 1000 đề đúng đáp án`, () => {
      for (let seed = 1; seed <= 1000; seed++) {
        const c = taoCau({ ...d, mon: 'toan', lop: Number(lop) }, seed);
        try {
          assert.ok(c.cauHoi && c.giaiThich);
          assert.ok(!/undefined|NaN|Infinity/.test(JSON.stringify(c)));
          if (c.kieu === 'chon') {
            assert.ok(c.luaChon.length >= 2 && dung(c) !== undefined);
            // Không có hai lựa chọn bằng giá trị nhau.
            const v = c.luaChon.map(x => (Number.isNaN(gt(x)) ? x : gt(x)));
            assert.equal(new Set(v).size, v.length, 'lựa chọn trùng giá trị');
          } else assert.ok(Number.isInteger(c.dapAn) && c.dapAn >= 0 && c.dapAn < 1e9);
          if (c.hinh) assert.ok(veHinh(c.hinh).startsWith('<svg') && !/NaN|undefined/.test(veHinh(c.hinh)));
          KIEM[lop][d.hamSinh](c);
        } catch (e) {
          e.message = `seed ${seed}: ${JSON.stringify(c)}\n${e.message}`;
          throw e;
        }
      }
    });
  }
}
