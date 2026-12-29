// Vẽ icon (ngôi sao trên nền xanh) ra PNG, không cần thư viện: node tools/tao-icon.js
import { writeFileSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';

const sao = Array.from({ length: 10 }, (_, i) => {
  const a = (i * Math.PI) / 5, r = i % 2 ? 0.15 : 0.34;
  return [0.5 + r * Math.sin(a), 0.52 - r * Math.cos(a)];
});
const trong = (x, y) => sao.reduce((kq, [x1, y1], i) => {
  const [x2, y2] = sao[(i + 9) % 10];
  return (y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !kq : kq;
}, false);

function khoi(loai, data) {
  const than = Buffer.concat([Buffer.from(loai), data]);
  const dau = Buffer.alloc(4), cuoi = Buffer.alloc(4);
  dau.writeUInt32BE(data.length);
  cuoi.writeUInt32BE(crc32(than));
  return Buffer.concat([dau, than, cuoi]);
}

for (const n of [192, 512]) {
  const tho = Buffer.alloc(n * (n * 3 + 1));
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      tho.set(trong((x + 0.5) / n, (y + 0.5) / n) ? [255, 210, 74] : [47, 125, 109], y * (n * 3 + 1) + 1 + x * 3);
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(n, 0);
  ihdr.writeUInt32BE(n, 4);
  ihdr.set([8, 2], 8);
  writeFileSync(new URL(`../assets/icons/icon-${n}.png`, import.meta.url), Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), khoi('IHDR', ihdr), khoi('IDAT', deflateSync(tho)), khoi('IEND', Buffer.alloc(0))
  ]));
}
console.log('Đã tạo icon.');
