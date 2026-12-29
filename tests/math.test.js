// Kiểm tra đáp án: tính lại độc lập từ đề bài và hình, không dùng lại công thức của hàm sinh.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { docSo, soLanNho, soLanMuon } from '../js/math/index.js';
import { hamSinh } from '../js/math/lop2.js';
import { taoCau } from '../js/session.js';

const { dang } = JSON.parse(readFileSync(new URL('../data/toan/lop-2.json', import.meta.url)));
const so = s => (s.match(/\d+/g) || []).map(Number);
const chonDung = c => c.luaChon[c.dapAn];
const tong = a => a.reduce((x, y) => x + y, 0);

function tinh(bieuThuc) {
  const p = bieuThuc.match(/\d+|[+−×:]/g);
  let kq = Number(p[0]);
  for (let i = 1; i < p.length; i += 2) {
    const b = Number(p[i + 1]);
    if (p[i] === '+') { assert.ok(soLanNho(kq, b) <= 1, `nhớ hai lượt: ${bieuThuc}`); kq += b; }
    if (p[i] === '−') { assert.ok(soLanMuon(kq, b) <= 1, `mượn hai lượt: ${bieuThuc}`); kq -= b; }
    if (p[i] === '×') kq *= b;
    if (p[i] === ':') kq /= b;
    assert.ok(Number.isInteger(kq) && kq >= 0 && kq <= 1000, bieuThuc);
  }
  return kq;
}
const phepTinh = c => assert.equal(c.dapAn, tinh(c.cauHoi.replace('Nhẩm: ', '').split('=')[0]));

const kiem = {
  docSo(c) {
    if (c.kieu === 'so') assert.equal(docSo(c.dapAn), c.cauHoi.match(/“(.+)”/)[1]);
    else assert.equal(chonDung(c), docSo(so(c.cauHoi)[0]));
  },
  tronTram: c => assert.deepEqual(c.luaChon.filter(x => x % 100 === 0), [chonDung(c)]),
  lienTruocSau: c => assert.equal(c.dapAn, so(c.cauHoi)[0] + (c.cauHoi.includes('sau') ? 1 : -1)),
  tongTramChuc: phepTinhKhongNho,
  tiaSo: c => assert.equal(c.dapAn, c.hinh.dau + c.hinh.an * c.hinh.buoc),
  soSanh(c) {
    const [a, b] = so(c.cauHoi);
    assert.equal(chonDung(c), a > b ? '>' : a < b ? '<' : '=');
  },
  lonNhatBeNhat(c) {
    const ds = so(c.cauHoi);
    assert.equal(Number(chonDung(c)), c.cauHoi.includes('lớn') ? Math.max(...ds) : Math.min(...ds));
  },
  sapXep(c) {
    const ds = so(chonDung(c));
    const dung = [...ds].sort((a, b) => (c.cauHoi.includes('bé đến lớn') ? a - b : b - a));
    assert.deepEqual(ds, dung);
    assert.equal(c.luaChon.length, 4);
  },
  uocLuongChuc: c => assert.equal(Number(chonDung(c)), Math.round(c.hinh.n / 10) * 10),
  thanhPhanCongTru(c) {
    const [a, b, kq] = so(c.cauHoi);
    const vt = viTriHoi(c.cauHoi);
    const i = vt >= 0 ? vt : [a, b, kq].indexOf(Number(c.cauHoi.match(/số (\d+)/)[1]));
    const ten = c.cauHoi.includes('+') ? ['số hạng', 'số hạng', 'tổng'] : ['số bị trừ', 'số trừ', 'hiệu'];
    assert.equal(chonDung(c), ten[i]);
  },
  cong: phepTinh,
  tru: phepTinh,
  haiDau: phepTinh,
  yNghiaNhan(c) {
    const ds = so(c.cauHoi);
    assert.equal(chonDung(c), `${ds[0]} × ${ds.length}`);
  },
  thanhPhanNhanChia(c) {
    const s = so(c.cauHoi).slice(0, 3);
    const vt = viTriHoi(c.cauHoi);
    const i = vt >= 0 ? vt : s.indexOf(Number(c.cauHoi.match(/, số (\d+)/)[1]));
    const ten = c.cauHoi.includes('×') ? ['thừa số', 'thừa số', 'tích'] : ['số bị chia', 'số chia', 'thương'];
    assert.equal(chonDung(c), ten[i]);
  },
  bangNhan: phepTinh,
  bangChia: phepTinh,
  nham20: c => { phepTinh(c); assert.ok(Math.max(c.dapAn, ...so(c.cauHoi)) <= 20); },
  nhamTron: c => { phepTinh(c); assert.equal(c.dapAn % 10, 0); },
  loiVanCongTru(c) {
    const [a, b] = so(c.cauHoi);
    assert.equal(c.dapAn, /thêm|nhiều hơn/.test(c.cauHoi) ? a + b : a - b);
    assert.ok(c.dapAn > 0 && c.dapAn <= 100);
  },
  loiVanNhanChia(c) {
    const [a, b] = so(c.cauHoi);
    assert.equal(c.dapAn, c.cauHoi.startsWith('Chia') ? a / b : a * b);
  },
  duong(c) {
    const ten = { diem: 'Điểm', doan: 'Đoạn thẳng', cong: 'Đường cong', thang: 'Đường thẳng', gapKhuc: 'Đường gấp khúc' };
    assert.equal(chonDung(c), ten[c.hinh.kieu]);
  },
  thangHang: c => assert.equal(chonDung(c), c.hinh.thang ? 'Có' : 'Không'),
  tuGiac: c => assert.equal(chonDung(c), { 0: 'Hình tròn', 3: 'Hình tam giác', 4: 'Hình tứ giác' }[c.hinh.n]),
  khoi(c) {
    const laCau = c.hinh ? c.hinh.kieu === 'cau' : /bóng|bi /i.test(c.cauHoi);
    assert.equal(chonDung(c), laCau ? 'Khối cầu' : 'Khối trụ');
  },
  doiDoDai(c) {
    const [, n, lon, nho] = c.cauHoi.match(/(\d+) (\S+) = … (\S+)/);
    const m = { cm: 1, dm: 10, m: 100, km: 100000 };
    assert.equal(c.dapAn, Number(n) * m[lon] / m[nho]);
  },
  gapKhuc: c => assert.equal(c.dapAn, tong(c.hinh.canh)),
  kgLit: c => assert.equal(c.dapAn, tinh(c.cauHoi.split('=')[0])),
  nangNhe(c) {
    const nang = c.hinh.traiNang ? c.hinh.trai : c.hinh.phai;
    const nhe = c.hinh.traiNang ? c.hinh.phai : c.hinh.trai;
    assert.equal(chonDung(c).toLowerCase(), c.cauHoi.includes('nặng') ? nang : nhe);
  },
  uocLuongDo(c) {
    assert.ok(['2 m', '15 cm', '6 m', '25 kg', '10 l', '100 km'].includes(chonDung(c)));
  },
  ngayGio(c) {
    const t = c.cauHoi.match(/Tháng (\d+)/);
    const kq = t ? new Date(2027, Number(t[1]), 0).getDate() : c.cauHoi.includes('phút') ? 60 : 24;
    assert.equal(c.dapAn, kq);
  },
  xemLich(c) {
    const [ngay] = so(c.cauHoi);
    const thu = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'];
    assert.equal(chonDung(c), thu[(c.hinh.lech + ngay - 1) % 7]);
    assert.equal(c.hinh.soNgay, new Date(2027, c.hinh.thang, 0).getDate());
  },
  dongHo(c) {
    assert.ok([15, 30].includes(c.hinh.phut));
    assert.equal(chonDung(c), `${c.hinh.gio} giờ ${c.hinh.phut} phút`);
  },
  tien: c => { assert.equal(c.dapAn, tong(c.hinh.to)); assert.ok(c.dapAn <= 1000); },
  kiemDem(c) {
    const icon = { 'quả táo': '🍎', 'bông hoa': '🌼', 'ngôi sao': '⭐', 'con cá': '🐟' }[c.cauHoi.match(/nhiêu (.+)\./)[1]];
    assert.equal(c.dapAn, c.hinh.ds.filter(x => x === icon).length);
  },
  bieuDoTranh(c) {
    const h = c.hinh.hang, lay = ten => h.find(x => x.ten === ten).so;
    if (c.cauHoi.includes('nhất')) assert.equal(lay(chonDung(c)), Math.max(...h.map(x => x.so)));
    else if (c.cauHoi.includes('nhiều hơn')) {
      const [, a, b] = c.cauHoi.match(/được\. (\S+) hái nhiều hơn (\S+) mấy/);
      assert.equal(c.dapAn, lay(a) - lay(b));
      assert.ok(c.dapAn > 0);
    } else assert.equal(c.dapAn, lay(c.cauHoi.match(/được\. (\S+) hái/)[1]));
  },
  khaNang(c) {
    const mau = c.cauHoi.match(/bóng (đỏ|xanh):/)[1];
    const n = c.hinh.bong.filter(x => x === mau).length;
    assert.equal(chonDung(c), n === 0 ? 'Không thể' : n === c.hinh.bong.length ? 'Chắc chắn' : 'Có thể');
  }
};
// Vị trí của số được hỏi khi đề phải nói rõ (-1 nếu không cần).
function viTriHoi(de) {
  return ['đứng trước dấu tính', 'đứng sau dấu tính', 'đứng sau dấu ='].findIndex(x => de.includes(x));
}
function phepTinhKhongNho(c) {
  assert.equal(c.dapAn, tong(so(c.cauHoi)));
}

test('mỗi dạng trong JSON có hàm sinh và có kiểm tra', () => {
  assert.deepEqual(dang.map(d => d.hamSinh).sort(), Object.keys(hamSinh).sort());
  assert.deepEqual(Object.keys(kiem).sort(), Object.keys(hamSinh).sort());
});

for (const d of dang) {
  test(`${d.ten}: 2000 đề đúng đáp án`, () => {
    for (let seed = 1; seed <= 2000; seed++) {
      // Dạng học kì 1 được thử cả với phạm vi 100.
      const max = d.hocKi === 1 && seed % 2 ? 100 : 1000;
      const c = taoCau(d, seed, max);
      try {
        if (max === 100 && d.hamSinh !== 'gapKhuc') {
          const chu = c.cauHoi.replace(/tháng \d+|\d+ tháng/gi, '') + JSON.stringify(c.luaChon || c.dapAn);
          if (!['ngayGio', 'xemLich', 'dongHo'].includes(d.hamSinh)) {
            assert.ok((chu.match(/\d+/g) || []).every(x => Number(x) <= 100), 'vượt phạm vi 100');
          }
        }
        assert.ok(c.cauHoi && c.giaiThich);
        assert.ok(!/undefined|NaN/.test(JSON.stringify(c)));
        if (c.kieu === 'chon') {
          assert.equal(new Set(c.luaChon).size, c.luaChon.length);
          assert.ok(c.luaChon.length >= 2 && chonDung(c) !== undefined);
        } else assert.ok(Number.isInteger(c.dapAn) && c.dapAn >= 0 && c.dapAn <= 1000);
        kiem[d.hamSinh](c);
      } catch (e) {
        e.message = `seed ${seed}: ${JSON.stringify(c)}\n${e.message}`;
        throw e;
      }
    }
  });
}

test('đọc số tiếng Việt', () => {
  const mau = { 5: 'năm', 15: 'mười lăm', 21: 'hai mươi mốt', 105: 'một trăm linh năm', 114: 'một trăm mười bốn', 324: 'ba trăm hai mươi tư', 500: 'năm trăm', 1000: 'một nghìn' };
  for (const [n, c] of Object.entries(mau)) assert.equal(docSo(Number(n)), c);
});
