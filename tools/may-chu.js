// Máy chủ tĩnh để xem thử trên máy: npm start rồi mở http://localhost:8766
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const goc = fileURLToPath(new URL('..', import.meta.url));
const LOAI = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };

createServer(async (yc, tl) => {
  try {
    let duong = decodeURIComponent(new URL(yc.url, 'http://x').pathname);
    if (duong.endsWith('/')) duong += 'index.html';
    const tep = normalize(join(goc, duong));
    if (!tep.startsWith(goc.endsWith(sep) ? goc : goc + sep)) throw new Error('ngoài thư mục');
    const nd = await readFile(tep);
    tl.writeHead(200, { 'content-type': `${LOAI[extname(tep)] || 'application/octet-stream'}; charset=utf-8` });
    tl.end(nd);
  } catch {
    tl.writeHead(404).end('Không tìm thấy');
  }
}).listen(8766, '127.0.0.1', () => console.log('http://localhost:8766'));
