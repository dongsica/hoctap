import test from 'node:test';
import assert from 'node:assert/strict';
import { nhanDien, MAU_NET } from '../js/viet-tay.js';

// Giả lập tay trẻ: run, co giãn lệch, hơi nghiêng.
let s = 7;
const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
function vetay(net) {
  const rong = 15 + r() * 8, cao = 15 + r() * 8, nghieng = (r() - 0.5) * 0.3;
  return net.map(n => n.flatMap((p, i) => (i ? Array.from({ length: 6 }, (_, k) => {
    const a = n[i - 1], t = (k + 1) / 6;
    const x = a.x + (p.x - a.x) * t, y = a.y + (p.y - a.y) * t;
    return { x: (x + nghieng * (8 - y) + (r() - 0.5) * 0.7) * rong, y: (y + (r() - 0.5) * 0.7) * cao };
  }) : [{ x: p.x * rong, y: p.y * cao }])));
}

test('nhận đúng nét mẫu đã bị làm méo', () => {
  let dung = 0, tong = 0;
  for (const m of MAU_NET) for (let i = 0; i < 20; i++) { tong++; if (nhanDien(vetay(m.net)) === m.so) dung++; }
  assert.ok(dung / tong > 0.95, `${dung}/${tong}`);
});

test('viết ngược chiều hoặc đảo thứ tự nét vẫn nhận ra', () => {
  for (const m of MAU_NET) assert.equal(nhanDien([...m.net].reverse().map(n => [...n].reverse())), m.so);
});

test('một chấm thì không đoán', () => {
  assert.equal(nhanDien([[{ x: 1, y: 1 }]]), null);
});
