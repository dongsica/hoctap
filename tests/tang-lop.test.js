import test from 'node:test';
import assert from 'node:assert/strict';
import { TRO } from '../js/ui/tro-choi.js';
import { NHOM, NHOM_LOP } from '../js/tro/chinh-ta.js';
import { NOI, tachNoi } from '../js/tro/luyen-noi.js';

const coTro = (id, lop, kieu) => TRO.some(t => t.id === id && (!kieu || t.kieu === kieu) && (!t.lop || t.lop.includes(lop)));

test('trò cho bé nhỏ không hiện ở lớp lớn, trò lớp lớn không hiện ở lớp 1', () => {
  for (const lop of [3, 4, 5]) for (const id of ['nhan-biet', 'danh-van', 'tap-to']) assert.ok(!coTro(id, lop), id + lop);
  assert.ok(!coTro('ghep-cap', 1, 'traiNghia'));
  assert.ok(!coTro('cuu-chuong', 1));
});

test('chính tả chia theo lớp, lớp 1 không có phần của lớp 3', () => {
  for (const ds of Object.values(NHOM_LOP)) for (const id of ds) assert.ok(NHOM.some(n => n.id === id), id);
  assert.ok(!NHOM_LOP[1].some(id => NHOM_LOP[3].includes(id)));
});

test('luyện nói có phần riêng cho từng lớp', () => {
  assert.equal(new Set([1, 2, 3, 4, 5].map(l => NOI[l])).size, 5);
  assert.equal(tachNoi(5)[0], 'Nồi đồng nấu ốc, nồi đất nấu ếch.');
  for (const l of [1, 2, 3, 4, 5]) assert.ok(tachNoi(l).length >= 8 && tachNoi(l).every(x => x.trim() === x && x));
});
