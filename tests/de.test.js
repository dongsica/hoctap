import test from 'node:test';
import assert from 'node:assert/strict';
import { tachDe } from '../js/ui/de.js';
import { quaDe } from '../js/session.js';

test('lời dặn tách khỏi phép tính', () => {
  assert.deepEqual(tachDe('Điền dấu >, < hoặc =: 6 … 7'), { loi: 'Điền dấu >, < hoặc =', phep: '6 … 7' });
  assert.deepEqual(tachDe('5 − 3 = ?'), { loi: 'Tính', phep: '5 − 3 = ?' });
  assert.equal(tachDe('28 kg + 10 kg = … kg').phep, '28 kg + 10 kg = … kg');
  assert.deepEqual(tachDe('Nam có 3 bông hoa. Nam có mấy bông hoa?'), { cho: 'Nam có 3 bông hoa.', loi: 'Nam có mấy bông hoa?' });
  assert.equal(tachDe('Trên bản đồ tỉ lệ 1 : 1000, đoạn đường dài 7 cm. Độ dài thật là bao nhiêu mét?').phep, undefined);
});

test('bỏ đề quá hiển nhiên', () => {
  for (const x of ['2 − 1 = ?', '5 × 1 = ?', '5 : 5 = ?', '20 − 20 = ?', 'Điền dấu >, < hoặc =: 4 … 4']) assert.ok(quaDe(x), x);
  for (const x of ['5 − 3 = ?', '4 + 2 = ?', '14 : 2 = ?', 'Điền dấu >, < hoặc =: 6 … 7']) assert.ok(!quaDe(x), x);
});
