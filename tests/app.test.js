import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { capNhat, congNgay, denHan } from '../js/srs.js';
import { taoPhien, SO_CAU } from '../js/session.js';
import { moi, kiemTraSaoLuu } from '../js/storage.js';
import { veHinh } from '../js/figures.js';
import { TEP_DU_LIEU, gop } from '../js/data.js';

const goc = new URL('../', import.meta.url);
const dang = gop(TEP_DU_LIEU.map(t => JSON.parse(readFileSync(new URL(t, goc)))));
const cau = { id: 'a', dang: 'x', cauHoi: '?', kieu: 'so', dapAn: 1 };

test('câu sai hỏi lại sau 1, 3, 7 ngày rồi thôi', () => {
  let ds = capNhat([], cau, false, '2026-12-30');
  assert.equal(ds[0].henNgay, '2026-12-31');
  ds = capNhat(ds, cau, true, '2026-12-31');
  assert.equal(ds[0].henNgay, '2027-01-03');
  ds = capNhat(ds, cau, true, '2027-01-03');
  assert.equal(ds[0].henNgay, '2027-01-10');
  assert.deepEqual(capNhat(ds, cau, true, '2027-01-10'), []);
});

test('sai lại thì quay về 1 ngày; chưa đến hẹn thì không tính', () => {
  let ds = capNhat([], cau, false, '2027-01-01');
  assert.equal(capNhat(ds, cau, true, '2027-01-01')[0].buoc, 0);
  ds = capNhat(ds, cau, true, '2027-01-02');
  ds = capNhat(ds, cau, false, '2027-01-05');
  assert.deepEqual([ds[0].buoc, ds[0].henNgay, ds[0].soLanSai], [0, '2027-01-06', 2]);
  assert.equal(denHan(ds, '2027-01-05').length, 0);
  assert.equal(congNgay('2028-02-28', 1), '2028-02-29');
});

test('phiên có 10 câu, tối đa 4 câu ôn', () => {
  const td = moi();
  td.onLai = Array.from({ length: 9 }, (_, i) => ({ id: `o${i}`, buoc: 0, henNgay: '2027-01-01', cau: { ...cau, id: `o${i}`, cauHoi: `ôn ${i}` } }));
  td.cauTuThem = [{ id: 'm1', cauHoi: 'Thủ đô?', dapAn: 'Hà Nội', sai: ['Huế'], giaiThich: '' }];
  for (let seed = 1; seed < 200; seed++) {
    const p = taoPhien(dang, td, '2027-01-02', seed, 'toan');
    assert.equal(p.length, SO_CAU);
    assert.equal(p.filter(c => c.laOnLai).length, 4);
    assert.equal(new Set(p.map(c => c.id)).size, SO_CAU);
  }
});

test('mọi hình đều vẽ được', () => {
  const p = [];
  for (let seed = 1; seed < 100; seed++) p.push(...taoPhien(dang, moi(), '2027-01-01', seed, 'toan'));
  for (const c of p.filter(c => c.hinh)) {
    const s = veHinh(c.hinh);
    assert.ok(s.startsWith('<svg') && !/NaN|undefined/.test(s), c.hinh.loai);
  }
});

test('file sao lưu: nhận đúng, từ chối sai', () => {
  const td = moi();
  td.onLai = capNhat([], cau, false, '2027-01-01');
  assert.deepEqual(kiemTraSaoLuu(JSON.parse(JSON.stringify(td))), td);
  for (const xau of [null, [], {}, { phienBan: 2 }, { phienBan: 1, onLai: [{}] }, { phienBan: 1, sao: '<b>' }]) {
    assert.throws(() => kiemTraSaoLuu(xau));
  }
});

test('mọi file trong danh sách lưu ngoại tuyến đều tồn tại và đủ', () => {
  const sw = readFileSync(new URL('sw.js', goc), 'utf8');
  const ds = [...sw.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]);
  for (const f of ds) assert.ok(existsSync(new URL(f, goc)), f);
  for (const f of ['index.html', 'js/app.js', 'js/math/lop2.js', 'js/ui/quiz.js', ...TEP_DU_LIEU, 'js/sound.js', 'js/ui/mascot.js', 'js/ui/shell.js', 'js/ui/stickers.js', 'js/ui/icons.js', 'js/ui/lucian.js', 'css/tokens.css', 'css/lucian.css', 'css/lucian2.css', 'js/ui/lucian2.js', 'js/ui/start.js', 'js/math/lop1.js', 'css/app.css']) assert.ok(ds.includes(f), f);
});
