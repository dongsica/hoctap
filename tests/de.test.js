import test from 'node:test';
import assert from 'node:assert/strict';
import { tachDe, toSo } from '../js/ui/de.js';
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

test('con số trong đề được đánh dấu, chữ thường vẫn được thoát ký tự', () => {
  assert.equal(toSo('cho 3 cái <kẹo>'), 'cho <b class="de-so">3</b> cái &lt;kẹo&gt;');
  assert.equal(toSo('giá 50 000 đồng'), 'giá <b class="de-so">50 000</b> đồng');
});

test('câu nhắc đứng trên, phép tính vào khung', () => {
  assert.deepEqual(tachDe('Gấp lên 7 lần là nhân 7. 10 × 7 = ?'), { loi: 'Gấp lên 7 lần là nhân 7.', phep: '10 × 7 = ?' });
  assert.deepEqual(tachDe('Tìm 1/7 của 49 bông hoa. 49 : 7 = ?'), { loi: 'Tìm 1/7 của 49 bông hoa.', phep: '49 : 7 = ?' });
});
