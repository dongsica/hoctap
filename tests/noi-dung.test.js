import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TEP_DU_LIEU, gop } from '../js/data.js';
import { taoCau, taoPhien, MON, SO_CAU } from '../js/session.js';
import { capNhat } from '../js/srs.js';
import { moi, kiemTraSaoLuu } from '../js/storage.js';

const dang = gop(TEP_DU_LIEU.map(t => JSON.parse(readFileSync(new URL('../' + t, import.meta.url)))));
const soan = dang.filter(d => d.cau);

test('câu soạn sẵn: đủ trường, không trùng lựa chọn, trộn vẫn đúng đáp án', () => {
  assert.equal(new Set(dang.map(d => d.id)).size, dang.length);
  for (const d of soan) {
    assert.ok(d.ten && d.yeuCauCanDat && d.goiYPhuHuynh && d.trangThai, d.id);
    for (const [i, c] of d.cau.entries()) {
      const o = d.id + ':' + i + ' ' + JSON.stringify(c);
      assert.ok(c.cauHoi && c.giaiThich && (c.xep ? c.luaChon.length === 1 : c.luaChon.length >= 2), o);
      assert.equal(new Set(c.luaChon).size, c.luaChon.length, o);
      for (let seed = i; seed < i + 50 * d.cau.length; seed += d.cau.length) {
        const q = taoCau(d, seed);
        assert.equal(q.luaChon[q.dapAn], c.luaChon[c.dapAn], o);
      }
    }
  }
});

test('mỗi môn, mỗi học kì đều đủ 10 câu không trùng, câu sai lưu lại được', () => {
  for (const lop of [1, 2, 3, 4, 5]) for (const mon of Object.keys(MON)) {
    for (const hocKi of [1, 2]) {
      const td = { ...moi(), lop, hocKi };
      for (let seed = 1; seed < 100; seed++) {
        const p = taoPhien(dang, td, '2027-01-01', seed, mon);
        assert.equal(p.length, SO_CAU, mon);
        assert.equal(new Set(p.map(c => c.id)).size, SO_CAU);
        assert.ok(p.every(c => c.mon === mon && c.lop === lop));
        if (mon === 'toan' && hocKi === 1) assert.ok(p.every(c => dang.find(d => d.id === c.dang).hocKi === 1));
      }
      td.onLai = taoPhien(dang, td, '2027-01-01', 5, mon).reduce((ds, c) => capNhat(ds, c, false, '2027-01-01'), []);
      kiemTraSaoLuu(JSON.parse(JSON.stringify(td)));
      const khac = Object.keys(MON).find(m => m !== mon);
      assert.ok(taoPhien(dang, td, '2027-01-02', 9, khac).every(c => !c.laOnLai));
      assert.equal(taoPhien(dang, td, '2027-01-02', 9, mon).filter(c => c.laOnLai).length, 4);
    }
  }
});

test('câu của mọi dạng đều lưu và đọc lại được', () => {
  for (const d of dang) {
    for (let seed = 1; seed <= 100; seed++) {
      const td = { ...moi(), onLai: capNhat([], taoCau(d, seed), false, '2027-01-01') };
      assert.doesNotThrow(() => kiemTraSaoLuu(JSON.parse(JSON.stringify(td))), `${d.id} seed ${seed}`);
    }
  }
});