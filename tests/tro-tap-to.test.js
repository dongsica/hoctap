import test from 'node:test';
import assert from 'node:assert/strict';
import { dsChu } from '../js/tro/tap-to.js';

const THUONG = ['a', 'ă', 'â', 'b', 'c', 'd', 'đ', 'e', 'ê', 'g', 'h', 'i', 'k', 'l', 'm', 'n', 'o', 'ô', 'ơ', 'p', 'q', 'r', 's', 't', 'u', 'ư', 'v', 'x', 'y'];
const HOA = ['A', 'Ă', 'Â', 'B', 'C', 'D', 'Đ', 'E', 'Ê', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'Ô', 'Ơ', 'P', 'Q', 'R', 'S', 'T', 'U', 'Ư', 'V', 'X', 'Y'];

test('bộ chữ số có đủ 0 đến 9, đúng thứ tự', () => {
  assert.deepEqual(dsChu('so'), ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']);
  assert.equal(dsChu('so').length, 10);
});

test('bộ chữ thường có đủ 29 chữ cái tiếng Việt', () => {
  const ds = dsChu('thuong');
  assert.equal(ds.length, 29);
  assert.deepEqual(ds, THUONG);
  assert.equal(new Set(ds).size, 29);
});

test('bộ chữ hoa có đủ 29 chữ cái tiếng Việt', () => {
  const ds = dsChu('hoa');
  assert.equal(ds.length, 29);
  assert.deepEqual(ds, HOA);
  assert.equal(new Set(ds).size, 29);
});

test('chữ hoa khớp từng chữ với chữ thường', () => {
  assert.deepEqual(dsChu('hoa').map(c => c.toLowerCase()), dsChu('thuong'));
});

test('mỗi lần gọi trả mảng mới, không làm đổi dữ liệu gốc', () => {
  const a = dsChu('so');
  a.pop();
  a.push('x');
  assert.deepEqual(dsChu('so'), ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']);
  assert.notEqual(dsChu('hoa'), dsChu('hoa'));
});

test('không truyền bộ thì mặc định là chữ số; tên bộ lạ trả mảng rỗng', () => {
  assert.deepEqual(dsChu(), dsChu('so'));
  assert.deepEqual(dsChu('chu-hoa'), HOA);
  assert.deepEqual(dsChu('chu-thuong'), THUONG);
  assert.deepEqual(dsChu('khong-co'), []);
});
