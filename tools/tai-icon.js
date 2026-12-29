// Tải hình SVG cho mọi emoji đang dùng trong app (Fluent Emoji, MIT) và icon nút (Lucide, ISC),
// rồi viết js/ui/hinh-ds.js. Chạy: node tools/tai-icon.js
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

const GOC = join(dirname(import.meta.filename), '..');
const MAU = /\p{Extended_Pictographic}️?(‍\p{Extended_Pictographic}️?)*/gu;
const BO_QUA = new Set(['©', '®', '™']);
// Dùng thêm trong các trò chơi, bản đồ, vườn, hồ sơ.
const THEM = '🧮💬🗺🌱🌿🌳🌲🌷🌞☁🌧🐣🐥🐝🦋🐞🍄🏠🚩🔒✅⭐🎯🎮🧩🃏✍🖨📅📊👦👧🐯🐨🐵🦖🦕🐳🐢🔥🎁💧👑🥇📚🔢🔤🗺🏡❤✨🎉👍💪';
const LUCIDE = ['x', 'arrow-right', 'arrow-left', 'play', 'circle-question-mark', 'volume-2', 'ear', 'repeat', 'house', 'calculator', 'book-open', 'message-circle', 'award', 'users', 'delete', 'map', 'sprout', 'gamepad-2', 'layers', 'grid-3x3', 'pen-line', 'printer', 'chart-column', 'user-plus', 'check', 'rotate-ccw', 'trash', 'eraser', 'shuffle', 'chevron-left', 'chevron-right'];

// Fluent đặt tên khác Unicode.
const KHAC = { '👒': 'womans hat', '🔺': 'red triangle' };

const ma = e => [...e].map(c => c.codePointAt(0).toString(16)).filter(x => x !== 'fe0f').join('-');

function quet(thuMuc, ds) {
  for (const f of readdirSync(thuMuc, { withFileTypes: true })) {
    const p = join(thuMuc, f.name);
    if (f.isDirectory()) { if (!['tests', 'icons', 'assets', 'tools'].includes(f.name)) quet(p, ds); }
    else if (/\.(js|json|html)$/.test(f.name) && f.name !== 'hinh-ds.js') for (const m of readFileSync(p, 'utf8').matchAll(MAU)) if (!BO_QUA.has(m[0])) ds.add(m[0]);
  }
  return ds;
}

async function lay(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'on-bai-icon-tool' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
}

const canDung = quet(GOC, new Set(THEM.match(MAU)));
const ten = new Map();
for (const dong of (await lay('https://unicode.org/Public/emoji/latest/emoji-test.txt')).split('\n')) {
  const m = dong.match(/^([0-9A-F ]+);.*# \S+ E[\d.]+ (.+)$/);
  if (!m) continue;
  const khoa = ma(String.fromCodePoint(...m[1].trim().split(' ').map(x => parseInt(x, 16))));
  if (!ten.has(khoa)) ten.set(khoa, m[2].trim());
}
const api = 'https://api.github.com/repos/microsoft/fluentui-emoji/git/trees/';
const cay = JSON.parse(await lay(api + 'main')).tree.find(x => x.path === 'assets');
const thuMuc = new Map(JSON.parse(await lay(api + cay.sha)).tree.map(x => [x.path.toLowerCase(), x.path]));

mkdirSync(join(GOC, 'icons/e'), { recursive: true });
mkdirSync(join(GOC, 'icons/ui'), { recursive: true });
const co = [], thieu = [];
for (const e of canDung) {
  const khoa = ma(e), dich = join(GOC, 'icons/e', khoa + '.svg');
  if (existsSync(dich)) { co.push(khoa); continue; }
  const folder = thuMuc.get(KHAC[e] || (ten.get(khoa) || '').toLowerCase());
  if (!folder) { thieu.push(`${e} ${ten.get(khoa)}`); continue; }
  const s = folder.toLowerCase().replaceAll(' ', '_');
  const goc = `https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/${encodeURIComponent(folder)}/`;
  try {
    let svg;
    try { svg = await lay(`${goc}Color/${encodeURIComponent(s)}_color.svg`); }
    catch { svg = await lay(`${goc}Default/Color/${encodeURIComponent(s)}_color_default.svg`); }
    writeFileSync(dich, svg);
    co.push(khoa);
  } catch (loi) { thieu.push(`${e} ${loi.message}`); }
}
for (const n of LUCIDE) {
  const dich = join(GOC, 'icons/ui', n + '.svg');
  if (existsSync(dich)) continue;
  try { writeFileSync(dich, await lay(`https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/${n}.svg`)); }
  catch (loi) { thieu.push(loi.message); }
}

co.sort();
writeFileSync(join(GOC, 'js/ui/hinh-ds.js'), `// Tự sinh bởi tools/tai-icon.js.\nexport const CO_HINH = new Set(${JSON.stringify(co)});\n`);
console.log('hình:', co.length, 'thiếu:', thieu.length);
console.log(thieu.join('\n'));
