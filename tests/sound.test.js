import test from 'node:test';
import assert from 'node:assert/strict';
import { loiTiengAnh } from '../js/sound.js';

const chon = (dang, cauHoi, dung, them) => ({ dang, cauHoi, kieu: 'chon', luaChon: [dung, 'x'], dapAn: 0, ...them });

test('phần tiếng Anh để nghe trước và sau khi trả lời', () => {
  assert.deepEqual(loiTiengAnh(chon('tv2-tu', 'Từ nào?', 'bàn')), {});
  assert.deepEqual(loiTiengAnh(chon('ta1-so', 'Nghe và chọn số đúng.', '1', { noi: 'one' })), { truoc: 'one', sau: 'one' });
  assert.equal(loiTiengAnh(chon('ta1-animals', 'Hình này tiếng Anh là gì?', 'cat')).sau, 'cat');
  assert.equal(loiTiengAnh(chon('ta3-dienTu', 'I … a student.', 'am')).sau, 'I am a student.');
  assert.equal(loiTiengAnh(chon('ta4-docHieu', 'How old is Linh?', 'Nine', { bai: 'My name is Linh.' })).truoc, 'My name is Linh.');
});
