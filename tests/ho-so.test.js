import test from 'node:test';
import assert from 'node:assert/strict';

const kho = new Map();
globalThis.localStorage = { getItem: k => kho.get(k) ?? null, setItem: (k, v) => kho.set(k, String(v)), removeItem: k => kho.delete(k) };
const { dsBe, themBe, theBe, chonBe, doc, ghi, TOI_DA_BE } = await import('../js/storage.js');

test('tối đa 5 hồ sơ, mỗi hồ sơ một lớp và tiến độ riêng', () => {
  ghi({ ...doc(), ten: 'An', lop: 1, hinh: '🐱', daBatDau: true });
  while (themBe()) ghi({ ...doc(), ten: 'B' + dsBe().chon, lop: 4, daBatDau: true });
  assert.equal(dsBe().ds.length, TOI_DA_BE);
  assert.equal(TOI_DA_BE, 5);
  chonBe(0);
  assert.equal(doc().lop, 1);
  assert.deepEqual(theBe(0), { id: 0, ten: 'An', hinh: '🐱', lop: 1, xong: true });
  assert.equal(theBe(dsBe().ds[4]).lop, 4);
});
