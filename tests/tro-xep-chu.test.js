import test from 'node:test';
import assert from 'node:assert/strict';
import { tachChu, layTu, cauTheoLop } from '../js/tro/xep-chu.js';

// Bộ sinh số giả ngẫu nhiên cố định để test luôn cho cùng kết quả.
function lcg(seed) {
  let x = seed >>> 0;
  return () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296);
}

const cauTu = (en, vi = 'nghĩa') => ({
  cauHoi: 'Hình này tiếng Anh là gì?',
  luaChon: [en],
  dapAn: 0,
  giaiThich: `${vi} là “${en}”.`,
  emoji: '🐱'
});

const dangTu = (lop, dsTu) => ({
  mon: 'tiengAnh',
  lop,
  ten: 'Từ vựng: thử',
  cau: dsTu.map(([en, vi]) => cauTu(en, vi))
});

const dsDang = [
  dangTu(3, [['cat', 'con mèo'], ['elephant', 'con voi'], ['computer', 'máy tính'], ['sun', 'mặt trời'], ['hi', 'xin chào'], ['beautiful', 'xinh đẹp'], ['ice cream', 'kem'], ['T-shirt', 'áo thun'], ['apple pie', 'bánh táo']]),
  dangTu(2, [['cat', 'con mèo'], ['book', 'quyển sách'], ['red', 'màu đỏ'], ['dog', 'con chó'], ['fish', 'con cá'], ['bird', 'con chim']]),
  dangTu(1, [['pen', 'bút'], ['bag', 'cặp'], ['ant', 'kiến']]),
  { ...dangTu(3, [['skip', 'bỏ qua']]), ten: 'Câu hỏi thường' },
  { ...dangTu(4, [['math', 'toán']]), mon: 'toan' }
];

test('tachChu: xáo chữ cái, luôn khác thứ tự gốc khi có thể', () => {
  for (const tu of ['ab', 'cat', 'book', 'apple', 'banana', 'computer']) {
    for (let seed = 0; seed < 40; seed++) {
      const kq = tachChu(tu, lcg(seed));
      assert.ok(Array.isArray(kq));
      assert.notEqual(kq.join(''), tu);
      assert.deepEqual([...kq].sort(), [...tu].sort());
    }
  }
});

test('tachChu: dùng ngauNhien, kể cả khi nó luôn chọn giữ nguyên thứ tự', () => {
  for (const rng of [() => 0, () => 0.5, () => 0.999999, () => 1, () => -5, () => NaN]) {
    const kq = tachChu('abcd', rng);
    assert.notEqual(kq.join(''), 'abcd');
    assert.deepEqual([...kq].sort(), ['a', 'b', 'c', 'd']);
  }
  let goi = 0;
  tachChu('abcd', () => { goi++; return 0.25; });
  assert.ok(goi > 0);
});

test('tachChu: rỗng, một chữ hoặc toàn chữ giống nhau thì giữ nguyên; không sửa đầu vào', () => {
  assert.deepEqual(tachChu(''), []);
  assert.deepEqual(tachChu('a'), ['a']);
  assert.deepEqual(tachChu('aaa'), ['a', 'a', 'a']);
  assert.deepEqual(tachChu('aa', () => 0), ['a', 'a']);
  const goc = ['a', 'a'];
  const kq = tachChu(goc);
  assert.notEqual(kq, goc);
  assert.deepEqual(goc, ['a', 'a']);
});

test('tachChu: nhận mảng tiếng của câu, trả mảng mới khác thứ tự gốc', () => {
  const tieng = ['Bé', 'Lan', 'đang', 'hát.'];
  for (let seed = 0; seed < 30; seed++) {
    const kq = tachChu(tieng, lcg(seed));
    assert.notDeepEqual(kq, tieng);
    assert.deepEqual([...kq].sort(), [...tieng].sort());
  }
  assert.deepEqual(tieng, ['Bé', 'Lan', 'đang', 'hát.']);
});

test('layTu: chỉ lấy từ tiếng Anh một tiếng dài 3–8 chữ, đủ 5 từ thì thôi', () => {
  const ket3 = layTu(dsDang, 3);
  assert.deepEqual(ket3.map(t => t.en), ['cat', 'elephant', 'computer', 'sun', 'book']);
  assert.equal(ket3[0].vi, 'con mèo');
  assert.equal(ket3[0].hinh, '🐱');
  assert.ok(ket3.every(t => /^[a-z]{3,8}$/.test(t.en)));

  const ket2 = layTu(dsDang, 2);
  assert.deepEqual(ket2.map(t => t.en), ['cat', 'book', 'red', 'dog', 'fish', 'bird']);

  // Lớp 4 chưa có từ tiếng Anh trong dữ liệu thử thì lấy tiếp từ lớp 3 rồi lớp 2.
  assert.deepEqual(layTu(dsDang, 4).map(t => t.en), ['cat', 'elephant', 'computer', 'sun', 'book']);
});

test('layTu: lớp 1 ít từ thì chỉ trả các từ hiện có, không lấy lớp cao hơn', () => {
  const ds = [dangTu(1, [['pen', 'bút'], ['bag', 'cặp'], ['ant', 'kiến']]), dangTu(2, [['book', 'sách']])];
  assert.deepEqual(layTu(ds, 1).map(t => t.en), ['pen', 'bag', 'ant']);
});

test('layTu: lấy thêm lớp thấp hơn vẫn lọc đúng và không trùng từ', () => {
  const ds = [
    dangTu(4, [['moon', 'mặt trăng']]),
    dangTu(3, [['moon', 'mặt trăng'], ['hi', 'chào'], ['beautiful', 'đẹp'], ['star', 'ngôi sao'], ['tree', 'cái cây'], ['rain', 'mưa']]),
    dangTu(2, [['book', 'sách']])
  ];
  assert.deepEqual(layTu(ds, 4).map(t => t.en), ['moon', 'star', 'tree', 'rain', 'book']);
});

test('20 câu tiếng Việt: mỗi lớp 4 câu, câu ngắn, không trùng tiếng', () => {
  const tatCa = [];
  for (let lop = 1; lop <= 5; lop++) {
    const ds = cauTheoLop(lop, lcg(lop));
    assert.equal(ds.length, 5);
    assert.deepEqual(ds.slice(0, 4).map(c => c.lop), [lop, lop, lop, lop]);
    tatCa.push(...ds.slice(0, 4));
  }
  assert.equal(tatCa.length, 20);
  assert.equal(new Set(tatCa.map(c => c.cau)).size, 20);
  for (const c of tatCa) {
    assert.ok(c.lop >= 1 && c.lop <= 5);
    assert.equal(c.cau, c.cau.trim());
    assert.ok(c.cau.endsWith('.'));
    assert.ok(!/\s{2,}/.test(c.cau));
    const tieng = c.cau.split(' ');
    assert.ok(tieng.length >= 3 && tieng.length <= 8, c.cau);
    assert.equal(new Set(tieng).size, tieng.length, c.cau);
  }
});

test('cauTheoLop: mỗi ván đủ 5 câu, 4 câu của lớp đang học và 1 câu lớp khác', () => {
  for (let lop = 1; lop <= 5; lop++) {
    const ds = cauTheoLop(lop, () => 0.5);
    assert.equal(ds.length, 5);
    assert.ok(ds.slice(0, 4).every(c => c.lop === lop));
    assert.notEqual(ds[4].lop, lop);
    assert.equal(new Set(ds.map(c => c.cau)).size, 5);
  }
});

test('cauTheoLop: lớp không có trong dữ liệu vẫn trả 5 câu khác nhau', () => {
  const ds = cauTheoLop(9, lcg(7));
  assert.equal(ds.length, 5);
  assert.equal(new Set(ds.map(c => c.cau)).size, 5);
});

test('tachChu xáo đúng các tiếng của mọi câu, không để nguyên thứ tự đúng', () => {
  const tatCa = [];
  for (let lop = 1; lop <= 5; lop++) tatCa.push(...cauTheoLop(lop, () => 0).slice(0, 4));
  for (const c of tatCa) {
    const tieng = c.cau.split(' ');
    const xao = tachChu(tieng, () => 0.999999);
    assert.notDeepEqual(xao, tieng);
    assert.deepEqual([...xao].sort(), [...tieng].sort());
  }
});
