import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { thongSo } from '../js/muc.js';
import { taoBo } from '../js/tro/ghep-cap.js';
import { taoPhien, SO_CAU } from '../js/session.js';
import { moi } from '../js/storage.js';
import { TEP_DU_LIEU, gop } from '../js/data.js';

const goc = new URL('../', import.meta.url);
const dang = gop(TEP_DU_LIEU.map(t => JSON.parse(readFileSync(new URL(t, goc)))));

test('ghép phép tính đúng số cặp và phạm vi theo lớp, mức', () => {
  for (const lop of [1, 2, 3, 4, 5]) for (const muc of [1, 2, 3]) for (let i = 0; i < 100; i++) {
    const cap = thongSo(lop, muc), bo = taoBo('toan', lop, [], Math.random, cap);
    assert.equal(bo.length, cap.soCap, `lớp ${lop} mức ${muc}`);
    if (cap.toan.gioiHan) assert.ok(bo.every(x => x.ketQua <= cap.toan.gioiHan));
  }
});

test('buổi học đủ 10 câu ở mọi lớp, môn, mức; mức dễ không quá 3 đáp án và số nhỏ hơn', () => {
  const tong = { 1: 0, 3: 0 };
  for (const lop of [1, 2, 3, 4, 5]) for (const mon of ['toan', 'tiengViet', 'tiengAnh']) for (const muc of [1, 2, 3]) for (let seed = 1; seed <= 15; seed++) {
    const p = taoPhien(dang, { ...moi(), lop, muc, hocKi: 1 }, '2027-01-01', seed, mon);
    assert.equal(p.length, SO_CAU, `lớp ${lop} ${mon} mức ${muc}`);
    if (muc === 1) assert.ok(p.every(c => c.kieu !== 'chon' || c.luaChon.length <= 3));
    for (const c of p) if (c.kieu === 'so' && muc !== 2) tong[muc] += c.dapAn;
  }
  assert.ok(tong[1] < tong[3] * 0.8, JSON.stringify(tong));
});
