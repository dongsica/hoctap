import test from 'node:test';
import assert from 'node:assert/strict';
import { taoBo } from '../js/tro/ghep-cap.js';

const rng = (seed = 1) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};

const tuMau = (so = 8) => Array.from({ length: so }, (_, i) => ({
  en: `word${i}`, vi: `nghĩa ${i}`, hinh: `hinh-${i}`
}));

test('từ và hình: 6 cặp khác nhau, chỉ lấy từ có hình', () => {
  const dsTu = [
    ...tuMau(7),
    { en: 'book', vi: 'sách', hinh: '' },
    { en: 'word0', vi: 'trùng từ', hinh: 'hinh-0' },
    { en: 'same', vi: 'trùng hình', hinh: 'hinh-1' }
  ];
  const bo = taoBo('anhHinh', 2, dsTu, rng(5));
  assert.equal(bo.length, 6);
  assert.equal(bo.filter(p => p.trai.chu === 'book').length, 0);
  assert.equal(new Set(bo.map(p => p.ketQua)).size, 6);
  assert.equal(new Set(bo.map(p => p.trai.chu)).size, 6);
  assert.deepEqual(bo.map(p => p.id), [0, 1, 2, 3, 4, 5]);
  for (const p of bo) {
    assert.equal(p.kieu, 'anhHinh');
    assert.equal(p.trai.loai, 'en');
    assert.equal(p.phai.loai, 'hinh');
    assert.equal(p.phai.chu, p.phai.hinh);
    assert.equal(p.phai.chu, p.ketQua);
  }
});

test('từ và hình: đủ 6 từ có hình thì chỉ lấy lớp đó, thiếu thì lấy thêm lớp thấp hơn', () => {
  const lop2 = Array.from({ length: 6 }, (_, i) => ({ en: `cao${i}`, vi: `C ${i}`, hinh: `h-cao-${i}`, lop: 2 }));
  const lop1 = Array.from({ length: 5 }, (_, i) => ({ en: `thap${i}`, vi: `T ${i}`, hinh: `h-thap-${i}`, lop: 1 }));
  const cao3 = [{ en: 'khac', vi: 'K', hinh: 'h-khac', lop: 3 }];

  const du = taoBo('anhHinh', 2, [...lop2, ...lop1, ...cao3], rng(8));
  assert.equal(du.length, 6);
  assert.ok(du.every(p => p.trai.chu.startsWith('cao')));

  const thieu = taoBo('anhHinh', 2, [...lop2.slice(0, 2), ...lop1, ...cao3], rng(9));
  assert.equal(thieu.length, 6);
  assert.ok(thieu.some(p => p.trai.chu === 'cao0') && thieu.some(p => p.trai.chu === 'cao1'));
  assert.equal(thieu.filter(p => p.trai.chu === 'khac').length, 0);
  assert.equal(new Set(thieu.map(p => p.ketQua)).size, 6);

  // Lớp đủ 6 từ nhưng trùng hình thì vẫn bù từ lớp thấp hơn cho đủ 6 cặp khác kết quả.
  const trungHinh = Array.from({ length: 6 }, (_, i) => ({ en: `t${i}`, vi: 'T', hinh: i < 2 ? 'h-cung' : `h-${i}`, lop: 2 }));
  const bu = taoBo('anhHinh', 2, [...trungHinh, ...lop1], rng(10));
  assert.equal(bu.length, 6);
  assert.equal(new Set(bu.map(p => p.ketQua)).size, 6);
});

test('từ và nghĩa: không trùng từ, không trùng nghĩa, bỏ từ thiếu nghĩa', () => {
  const dsTu = [
    { en: 'cat', vi: 'con mèo' }, { en: 'dog', vi: 'con chó' },
    { en: 'bird', vi: 'con chim' }, { en: 'fish', vi: 'con cá' },
    { en: 'pig', vi: 'con lợn' }, { en: 'cow', vi: 'con bò' },
    { en: 'duck', vi: 'con vịt' }, { en: 'cat', vi: 'mèo' },
    { en: 'kitten', vi: 'con mèo' }, { en: 'none', vi: '' }
  ];
  const bo = taoBo('anhViet', 1, dsTu, rng(21));
  assert.equal(bo.length, 6);
  assert.equal(new Set(bo.map(p => p.trai.chu)).size, 6);
  assert.equal(new Set(bo.map(p => p.ketQua)).size, 6);
  for (const p of bo) {
    assert.equal(p.kieu, 'anhViet');
    assert.equal(p.trai.loai, 'en');
    assert.equal(p.phai.loai, 'vi');
    assert.equal(p.phai.chu, p.ketQua);
    assert.ok(p.phai.chu);
    assert.notEqual(p.trai.chu, 'none');
  }
  assert.equal(taoBo('anhViet', 1, dsTu.slice(0, 3), rng(2)).length, 3);

  const coLop = [
    ...Array.from({ length: 6 }, (_, i) => ({ en: `lop2-${i}`, vi: `nghĩa 2-${i}`, lop: 2 })),
    { en: 'lop1', vi: 'nghĩa lớp 1', lop: 1 }
  ];
  const bo2 = taoBo('anhViet', 2, coLop, rng(3));
  assert.equal(bo2.length, 6);
  assert.equal(bo2.filter(p => p.trai.chu === 'lop1').length, 0);
});

function kiemTraCongTru(bo, gioiHan) {
  assert.equal(bo.length, 6);
  const dsKq = new Set(), dsCau = new Set();
  for (const p of bo) {
    assert.equal(p.kieu, 'toan');
    assert.equal(p.trai.loai, 'toan');
    assert.equal(p.phai.loai, 'so');
    const m = p.trai.chu.match(/^(\d+) ([+-]) (\d+)$/);
    assert.ok(m, p.trai.chu);
    const a = Number(m[1]), b = Number(m[3]);
    const kq = m[2] === '+' ? a + b : a - b;
    assert.equal(kq, p.ketQua);
    assert.equal(p.phai.chu, String(kq));
    assert.ok(a >= 1 && a <= gioiHan && b >= 1 && b <= gioiHan, p.trai.chu);
    assert.ok(kq >= 0 && kq <= gioiHan, p.trai.chu);
    dsKq.add(kq);
    dsCau.add(p.trai.chu);
  }
  assert.equal(dsKq.size, 6);
  assert.equal(dsCau.size, 6);
}

test('phép tính lớp 1: cộng trừ trong 10, 6 kết quả khác nhau', () => {
  for (let seed = 1; seed <= 40; seed++) kiemTraCongTru(taoBo('toan', 1, [], rng(seed)), 10);
});

test('phép tính lớp 2: cộng trừ trong 100, 6 kết quả khác nhau', () => {
  for (let seed = 1; seed <= 25; seed++) kiemTraCongTru(taoBo('toan', 2, [], rng(seed)), 100);
});

test('phép tính lớp 3 trở lên: dùng bảng nhân, 6 kết quả khác nhau', () => {
  for (const lop of [3, 4, 5]) {
    for (let seed = 1; seed <= 15; seed++) {
      const bo = taoBo('toan', lop, [], rng(seed));
      assert.equal(bo.length, 6);
      const dsKq = new Set(), dsCau = new Set();
      for (const p of bo) {
        assert.equal(p.kieu, 'toan');
        assert.equal(p.trai.loai, 'toan');
        assert.equal(p.phai.loai, 'so');
        const m = p.trai.chu.match(/^(\d+) × (\d+)$/);
        assert.ok(m, p.trai.chu);
        const a = Number(m[1]), b = Number(m[2]);
        assert.ok(a >= 2 && a <= 9 && b >= 2 && b <= 9, p.trai.chu);
        assert.equal(a * b, p.ketQua);
        assert.equal(p.phai.chu, String(p.ketQua));
        dsKq.add(p.ketQua);
        dsCau.add(p.trai.chu);
      }
      assert.equal(dsKq.size, 6);
      assert.equal(dsCau.size, 6);
    }
  }
});

test('taoBo thuần và ổn định với cùng bộ ngẫu nhiên', () => {
  const dsTu = tuMau(8).map((t, i) => ({ ...t, lop: 2 - (i % 2) }));
  const truoc = JSON.stringify(dsTu);
  const a = taoBo('anhHinh', 2, dsTu, rng(77));
  const b = taoBo('anhHinh', 2, dsTu, rng(77));
  assert.deepEqual(a, b);
  assert.equal(JSON.stringify(dsTu), truoc);
  assert.deepEqual(taoBo('toan', 2, dsTu, rng(77)), taoBo('toan', 2, [], rng(77)));
});
