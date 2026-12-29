import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TEP_DU_LIEU, gop } from '../js/data.js';
import { MON } from '../js/session.js';
import { moi } from '../js/storage.js';
import { taoPhieu } from '../js/tro/in-phieu.js';

const dang = gop(TEP_DU_LIEU.map(t => JSON.parse(readFileSync(new URL('../' + t, import.meta.url)))));

test('mỗi môn, mỗi lớp, 10/20/30 câu: đủ số câu, không trùng, không có câu cần nghe', () => {
  for (const lop of [1, 2, 3, 4, 5]) {
    for (const mon of Object.keys(MON)) {
      for (const soCau of [10, 20, 30]) {
        const td = { ...moi(), lop, hocKi: 2 };
        const ds = taoPhieu(dang, td, mon, soCau, 17 + lop * 3 + soCau);
        const nhan = `${mon} lớp ${lop} ${soCau} câu`;
        assert.equal(ds.length, soCau, nhan);
        assert.equal(new Set(ds.map(c => c.id)).size, soCau, nhan + ' trùng id');
        assert.ok(ds.every(c => c.mon === mon && c.lop === lop), nhan + ' sai môn hoặc lớp');
        assert.ok(ds.every(c => !Object.hasOwn(c, 'noi')), nhan + ' còn câu cần nghe');
        const tuSinh = ds.filter(c => !c.nganHang);
        assert.equal(new Set(tuSinh.map(c => c.cauHoi + JSON.stringify(c.hinh ?? null))).size, tuSinh.length, nhan + ' trùng câu sinh');
      }
    }
  }
});

test('Toán học kì 1 chỉ lấy câu của học kì 1', () => {
  for (const lop of [1, 2, 3, 4, 5]) {
    const td = { ...moi(), lop, hocKi: 1 };
    const ds = taoPhieu(dang, td, 'toan', 30, 5);
    assert.equal(ds.length, 30, `lớp ${lop}`);
    assert.ok(ds.every(c => dang.find(d => d.id === c.dang)?.hocKi === 1), `lớp ${lop}`);
  }
});

test('cùng seed ra cùng đề, khác seed ra đề khác; không sửa dữ liệu đầu vào', () => {
  const td = { ...moi(), lop: 3, hocKi: 2 };
  const truoc = JSON.stringify(td);
  const a = taoPhieu(dang, td, 'toan', 20, 123);
  const b = taoPhieu(dang, td, 'toan', 20, 123);
  const c = taoPhieu(dang, td, 'toan', 20, 124);
  assert.equal(a.length, 20);
  assert.deepEqual(a.map(x => x.id), b.map(x => x.id));
  assert.notDeepEqual(c.map(x => x.id), a.map(x => x.id));
  assert.equal(JSON.stringify(td), truoc);
});

test('lấy cả câu ôn lại và câu bố mẹ thêm', () => {
  const td = { ...moi(), lop: 2, hocKi: 2 };
  const goc = taoPhieu(dang, td, 'toan', 10, 9);
  td.onLai = goc.slice(0, 4).map(c => ({ id: c.id, cau: c, buoc: 0, henNgay: '2000-01-01', soLanSai: 1 }));
  td.cauTuThem = [{ id: 'tt-1', mon: 'toan', lop: 2, cauHoi: 'Mấy cộng mấy bằng 5?', dapAn: '2 + 3', sai: ['1 + 3', '4 + 4'], giaiThich: 'Thử lại nhé.' }];
  const ds = taoPhieu(dang, td, 'toan', 20, 9);
  assert.equal(ds.length, 20);
  assert.equal(new Set(ds.map(c => c.id)).size, 20);
  assert.ok(ds.every(c => !Object.hasOwn(c, 'noi')));
  assert.ok(ds.some(c => c.dang === 'tu-them' && c.cauHoi === 'Mấy cộng mấy bằng 5?'));
});

const nganHang = (id, cau) => ({ id, mon: 'tiengAnh', lop: 2, ten: id, cau });

test('bỏ câu có trường noi, không trùng, không lặp vô hạn khi thiếu câu', () => {
  const td = { ...moi(), lop: 2, hocKi: 2 };
  const dsDang = [
    nganHang('anh-1', [
      { cauHoi: 'Nghe và chọn nghĩa đúng.', luaChon: ['con mèo', 'con chó'], dapAn: 0, noi: 'cat' },
      { cauHoi: '“con mèo” trong tiếng Anh là gì?', luaChon: ['cat', 'dog'], dapAn: 0 },
      { cauHoi: '“con chó” trong tiếng Anh là gì?', luaChon: ['dog', 'cat'], dapAn: 0 }
    ]),
    nganHang('anh-2', [
      { cauHoi: 'Từ “cat” nghĩa là gì?', luaChon: ['con mèo', 'con chó'], dapAn: 0 },
      { cauHoi: 'Nghe và chọn nghĩa đúng.', luaChon: ['con chim', 'con cá'], dapAn: 0, noi: 'bird' },
      { cauHoi: 'Nghe rồi khoanh từ đúng.', luaChon: ['bird', 'fish'], dapAn: 0, noi: '' }
    ])
  ];
  const du = taoPhieu(dsDang, td, 'tiengAnh', 3, 8);
  assert.equal(du.length, 3);
  assert.equal(new Set(du.map(c => c.id)).size, 3);
  assert.ok(du.every(c => !Object.hasOwn(c, 'noi') && c.mon === 'tiengAnh' && c.lop === 2));

  const thieu = taoPhieu(dsDang, td, 'tiengAnh', 10, 8);
  assert.equal(thieu.length, 3);
  assert.equal(new Set(thieu.map(c => c.id)).size, 3);
  assert.equal(taoPhieu(dsDang, td, 'toan', 10, 8).length, 0);

  const chiNghe = [nganHang('anh-3', [{ cauHoi: 'Nghe và chọn.', luaChon: ['a', 'b'], dapAn: 0, noi: 'hi' }])];
  assert.deepEqual(taoPhieu(chiNghe, td, 'tiengAnh', 10, 3), []);
});

test('tiến độ thiếu onLai, cauTuThem, thongKe vẫn chạy', () => {
  const ds = taoPhieu(dang, { lop: 2, hocKi: 2 }, 'toan', 10, 4);
  assert.equal(ds.length, 10);
  assert.ok(ds.every(c => c.mon === 'toan' && c.lop === 2 && !Object.hasOwn(c, 'noi')));
});
