import test from 'node:test';
import assert from 'node:assert/strict';
import { BAI_DOC, baiCuaLop } from '../js/doc/bai.js';
import { capNhatTieng, demTieng } from '../js/ui/tap-doc.js';
import { goiYMuc, mucTuDiem, hetLuot } from '../js/muc.js';

test('mỗi lớp có bài đọc cả ba mức, bài khó dài hơn, câu hỏi không trùng đáp án', () => {
  for (const lop of [1, 2, 3, 4, 5]) {
    const dai = [1, 2, 3].map(muc => Math.max(...baiCuaLop(lop).filter(b => b.loai === 'bai' && b.muc === muc).map(demTieng)));
    assert.ok(dai[0] < dai[1] && dai[1] < dai[2], `lớp ${lop}: ${dai}`);
  }
  assert.equal(new Set(BAI_DOC.map(b => b.id)).size, BAI_DOC.length);
  for (const b of BAI_DOC) {
    assert.ok(b.cau.length && b.cau.every(Boolean), b.id);
    for (const [, ...ds] of b.hoi) assert.equal(new Set(ds).size, ds.length, b.id);
  }
});

test('tiếng đọc sai hẹn lại sau 1, 3, 7 ngày rồi thôi', () => {
  let ds = capNhatTieng([], 'nghé', false, '2027-01-01');
  assert.equal(ds[0].hen, '2027-01-02');
  ds = capNhatTieng(ds, 'nghé', true, '2027-01-02');
  assert.equal(ds[0].hen, '2027-01-05');
  ds = capNhatTieng(ds, 'nghé', true, '2027-01-05');
  assert.equal(ds[0].hen, '2027-01-12');
  assert.deepEqual(capNhatTieng(ds, 'nghé', true, '2027-01-12'), []);
});

test('gợi ý mức, mức từ bài dò và giới hạn số buổi', () => {
  const buoi = dung => ({ ngay: '2027-01-01', muc: 2, lop: 2, dung, tong: 10 });
  const td = (...d) => ({ lop: 2, muc: 2, gioiHan: 2, nhatKy: d.map(buoi) });
  assert.equal(goiYMuc(td(9, 10)), 3);
  assert.equal(goiYMuc(td(3, 4)), 1);
  assert.equal(goiYMuc(td(9, 6)), 0);
  assert.equal(goiYMuc(td(10)), 0);
  assert.deepEqual([mucTuDiem(8, 10), mucTuDiem(5, 10), mucTuDiem(4, 10)], [3, 2, 1]);
  assert.ok(hetLuot(td(1, 1), '2027-01-01'));
  assert.ok(!hetLuot(td(1), '2027-01-01'));
});
