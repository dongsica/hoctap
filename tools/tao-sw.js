// Viết lại icons.js (từ Lucide) và danh sách file lưu ngoại tuyến trong sw.js.
// Chạy sau mỗi lần thêm file: node tools/tao-sw.js
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';

const GOC = join(dirname(import.meta.filename), '..');

const TEN_ICON = {
  nha: 'house', toan: 'calculator', tiengViet: 'book-open', tiengAnh: 'message-circle', nhanDan: 'award', boMe: 'users',
  huongDan: 'circle-question-mark', xoa: 'delete', thoat: 'x', tiep: 'arrow-right', lui: 'arrow-left', choi: 'play',
  loa: 'volume-2', tai: 'ear', lapLai: 'repeat', banDo: 'map', vuon: 'sprout', troChoi: 'gamepad-2', the: 'layers',
  bang: 'grid-3x3', but: 'pen-line', inGiay: 'printer', bieuDo: 'chart-column', themNguoi: 'user-plus', dung: 'check',
  lamLai: 'rotate-ccw', thung: 'trash', tay: 'eraser', tron: 'shuffle', trai: 'chevron-left', phai: 'chevron-right'
};
const dong = Object.entries(TEN_ICON).map(([k, f]) => {
  const ruot = readFileSync(join(GOC, 'icons/ui', f + '.svg'), 'utf8').match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1].replace(/\s+/g, ' ').trim();
  return `  ${k}: I('${ruot}')`;
});
writeFileSync(join(GOC, 'js/ui/icons.js'), `// Tự sinh bởi tools/tao-sw.js từ Lucide (ISC License, lucide.dev).
const I = d => \`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\${d}</svg>\`;

export const ICON = {
${dong.join(',\n')}
};
`);

const tep = ['./', './index.html', './manifest.webmanifest'];
function quet(d) {
  for (const f of readdirSync(join(GOC, d), { withFileTypes: true })) {
    const p = `${d}/${f.name}`;
    if (f.isDirectory()) { if (p !== 'icons/ui') quet(p); }
    else if (/\.(js|css|json|svg|png)$/.test(f.name)) tep.push('./' + p);
  }
}
['css', 'js', 'data', 'icons', 'assets'].forEach(quet);

const sw = join(GOC, 'sw.js');
let t = readFileSync(sw, 'utf8').replace(/\r\n/g, '\n');
t = t.replace(/const KHO = 'on-bai-(\d+)';/, (_, n) => `const KHO = 'on-bai-${Number(n) + 1}';`);
t = t.replace(/const TEP = \[[\s\S]*?\n\];/, `const TEP = [\n${tep.map(x => `  '${x}'`).join(',\n')}\n];`);
writeFileSync(sw, t);
console.log('sw:', tep.length, 'file', relative(GOC, sw).split(sep).join('/'));
