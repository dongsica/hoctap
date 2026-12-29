import test from 'node:test';
import assert from 'node:assert/strict';
import { taoCauLuyen } from '../js/tro/cuu-chuong.js';

const BANG = [2, 3, 4, 5, 6, 7, 8, 9];

// Máy ngẫu nhiên giả cố định để test lần nào cũng cho cùng kết quả.
function mayNgauNhien(hat) {
  let x = hat >>> 0;
  return () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return x / 4294967296;
  };
}

function kiemCau(cau, bang, phep) {
  assert.equal(cau.bang, bang);
  assert.equal(cau.phep, phep);
  assert.ok(Number.isInteger(cau.a) && Number.isInteger(cau.b) && Number.isInteger(cau.dapAn));
  if (phep === 'nhan') {
    assert.equal(cau.a, bang);
    assert.ok(cau.b >= 1 && cau.b <= 9);
    assert.equal(cau.dapAn, bang * cau.b);
    assert.equal(cau.cauHoi, `${bang} × ${cau.b} = ?`);
  } else {
    assert.equal(cau.b, bang);
    assert.ok(cau.dapAn >= 1 && cau.dapAn <= 9);
    assert.equal(cau.a, bang * cau.dapAn);
    assert.equal(cau.cauHoi, `${cau.a} : ${bang} = ?`);
  }
  assert.equal(cau.luaChon.length, 4);
  assert.equal(new Set(cau.luaChon).size, 4);
  assert.equal(cau.luaChon.filter(v => v === cau.dapAn).length, 1);
  const max = phep === 'chia' ? 9 : 81;
  for (const v of cau.luaChon) {
    assert.ok(Number.isInteger(v) && v >= 1 && v <= max);
  }
}

test('phép nhân: chọn thừa số đúng theo ngauNhien', () => {
  const dau = taoCauLuyen(7, 'nhan', () => 0);
  assert.equal(dau.a, 7);
  assert.equal(dau.b, 1);
  assert.equal(dau.dapAn, 7);
  assert.equal(dau.cauHoi, '7 × 1 = ?');

  const cuoi = taoCauLuyen(7, 'nhan', () => 0.999999);
  assert.equal(cuoi.b, 9);
  assert.equal(cuoi.dapAn, 63);
  assert.equal(cuoi.cauHoi, '7 × 9 = ?');
});

test('phép chia: số bị chia và thương đúng theo ngauNhien', () => {
  const dau = taoCauLuyen(4, 'chia', () => 0);
  assert.equal(dau.a, 4);
  assert.equal(dau.b, 4);
  assert.equal(dau.dapAn, 1);
  assert.equal(dau.cauHoi, '4 : 4 = ?');

  const cuoi = taoCauLuyen(4, 'chia', () => 0.999999);
  assert.equal(cuoi.a, 36);
  assert.equal(cuoi.b, 4);
  assert.equal(cuoi.dapAn, 9);
  assert.equal(cuoi.cauHoi, '36 : 4 = ?');
});

test('mọi bảng 2–9, cả nhân và chia, luôn có 4 đáp án khác nhau và đúng', () => {
  let hat = 1;
  for (const bang of BANG) {
    for (const phep of ['nhan', 'chia']) {
      const ngauNhien = mayNgauNhien(hat++);
      for (let lan = 0; lan < 100; lan++) {
        kiemCau(taoCauLuyen(bang, phep, ngauNhien), bang, phep);
      }
    }
  }
});

test('ngauNhien trả về 1 vẫn không vượt quá thừa số 9 và đáp án vẫn hợp lệ', () => {
  const nhan = taoCauLuyen(9, 'nhan', () => 1);
  assert.equal(nhan.b, 9);
  assert.equal(nhan.dapAn, 81);
  kiemCau(nhan, 9, 'nhan');

  const chia = taoCauLuyen(9, 'chia', () => 1);
  assert.equal(chia.a, 81);
  assert.equal(chia.dapAn, 9);
  kiemCau(chia, 9, 'chia');
});

test('bảng hoặc phép không hợp lệ thì báo lỗi', () => {
  for (const bang of [1, 10, 2.5, '3', NaN]) {
    assert.throws(() => taoCauLuyen(bang, 'nhan'), /Bảng/);
  }
  for (const phep of ['cong', 'NHAN', '', undefined]) {
    assert.throws(() => taoCauLuyen(3, phep), /Phép/);
  }
});
