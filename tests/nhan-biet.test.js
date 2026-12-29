import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { raDe, cauDo } from '../js/tro/nhan-biet.js';

const ds = JSON.parse(readFileSync(new URL('../data/nhan-biet.json', import.meta.url), 'utf8'));

test('mỗi mục có ảnh, tên, tác giả và giấy phép mở', () => {
  assert.equal(new Set(ds.map(m => m.id)).size, ds.length);
  for (const m of ds) {
    assert.ok(existsSync(new URL(`../assets/nhan-biet/${m.id}.jpg`, import.meta.url)), m.id);
    assert.ok(m.vi && m.en && m.tacGia && m.trang.startsWith('https://commons.wikimedia.org/'), m.id);
    assert.match(m.giayPhep, /^(public domain|cc0|cc by|pd|attribution)/i, m.id);
  }
});

test('mỗi nhóm đủ ảnh để đố, câu đố luôn có đáp án và không trùng', () => {
  for (const nhom of new Set(ds.map(m => m.nhom))) {
    const g = ds.filter(m => m.nhom === nhom);
    assert.ok(g.length >= 4, nhom);
    for (const m of g) {
      const de = raDe(g, m, 4);
      assert.equal(new Set(de.map(x => x.id)).size, 4);
      assert.ok(de.includes(m));
    }
  }
  assert.equal(cauDo({ vi: 'con bò', en: 'cow' }, 'vi'), 'Con bò đâu?');
});
