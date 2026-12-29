import test from 'node:test';
import assert from 'node:assert/strict';
import { xepLai } from '../js/tro/the-tu.js';

const chong = ['a', 'b', 'c', 'd'];

test('con nhớ rồi: bỏ thẻ đầu, không sửa chồng cũ', () => {
  assert.deepEqual(xepLai(chong, true), ['b', 'c', 'd']);
  assert.deepEqual(chong, ['a', 'b', 'c', 'd']);
});

test('ôn thêm: thẻ đầu quay lại cuối chồng, không sửa chồng cũ', () => {
  assert.deepEqual(xepLai(chong, false), ['b', 'c', 'd', 'a']);
  assert.deepEqual(chong, ['a', 'b', 'c', 'd']);
});

test('chồng một thẻ hoặc rỗng vẫn chạy đúng', () => {
  assert.deepEqual(xepLai(['a'], true), []);
  assert.deepEqual(xepLai(['a'], false), ['a']);
  assert.deepEqual(xepLai([], true), []);
  assert.deepEqual(xepLai([], false), []);
  const mot = ['a'];
  assert.notEqual(xepLai(mot, false), mot);
});

test('luôn trả chồng mới, không đổi thứ tự thẻ trong chồng cũ', () => {
  const goc = [{ en: 'cat' }, { en: 'dog' }, { en: 'bird' }];
  const nho = xepLai(goc, true);
  const them = xepLai(goc, false);
  assert.notEqual(nho, goc);
  assert.notEqual(them, goc);
  assert.deepEqual(goc.map(t => t.en), ['cat', 'dog', 'bird']);
  assert.deepEqual(nho.map(t => t.en), ['dog', 'bird']);
  assert.deepEqual(them.map(t => t.en), ['dog', 'bird', 'cat']);
});

test('nhớ dần từng thẻ cho đến khi hết chồng', () => {
  let c = [...chong];
  c = xepLai(c, false); // a xuống cuối: b c d a
  c = xepLai(c, true);  // bỏ b
  c = xepLai(c, true);  // bỏ c
  c = xepLai(c, true);  // bỏ d
  assert.deepEqual(c, ['a']);
  assert.deepEqual(xepLai(c, true), []);
});
