import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CAP, danhVan } from '../js/tro/danh-van.js';
import { NHOM } from '../js/tro/chinh-ta.js';

test('đánh vần đúng thứ tự âm đầu, vần, thanh', () => {
  assert.deepEqual(danhVan('bò'), ['bờ', 'o', 'bo', 'huyền', 'bò']);
  assert.deepEqual(danhVan('trâu'), ['trờ', 'âu', 'trâu']);
  assert.deepEqual(danhVan('ghế'), ['gờ', 'ê', 'ghê', 'sắc', 'ghế']);
  assert.deepEqual(danhVan('ổi'), ['ôi', 'hỏi', 'ổi']);
  assert.deepEqual(danhVan('ô'), ['ô']);
});

test('mỗi cấp đủ hình để chọn; cấp khó là từ ghép', () => {
  for (const ds of CAP) {
    assert.ok(ds.length >= 8);
    for (const m of ds) assert.ok(existsSync(new URL(`../assets/nhan-biet/${m.id}.jpg`, import.meta.url)), m.id);
  }
  assert.ok(CAP[2].every(m => m.chu.includes(' ')));
  assert.ok(CAP[0].concat(CAP[1]).every(m => !m.chu.includes(' ')));
});

test('chính tả: mỗi nhóm đủ 10 cặp, hai chữ khác nhau, không lặp', () => {
  for (const n of NHOM) {
    assert.ok(n.cap.length >= 10, n.id);
    assert.equal(new Set(n.cap.map(c => c[0])).size, n.cap.length, n.id);
    for (const [dung, sai] of n.cap) assert.ok(dung && sai && dung !== sai, n.id);
  }
});
