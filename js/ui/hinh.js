// Thay emoji (vẽ bằng font của máy) bằng hình SVG Fluent Emoji (Microsoft, MIT) trong icons/e/.
// Dữ liệu vẫn ghi emoji cho dễ đọc; chỉ lúc hiện lên mới đổi.
import { CO_HINH } from './hinh-ds.js';

const MAU = /\p{Extended_Pictographic}️?(‍\p{Extended_Pictographic}️?)*/gu;
export const maHinh = e => [...e].map(c => c.codePointAt(0).toString(16)).filter(x => x !== 'fe0f').join('-');
export const duongDan = e => `icons/e/${maHinh(e)}.svg`;

// Chuỗi HTML cho một hình.
export const hinh = (e, lop = '') => `<img class="emo ${lop}" src="${duongDan(e)}" alt="${e}" draggable="false">`;

function doiChu(nut) {
  const chu = nut.data;
  const cha = nut.parentNode;
  if (!cha || cha.closest?.('svg, script, style, textarea, option')) return;
  const trung = [...chu.matchAll(MAU)].filter(m => CO_HINH.has(maHinh(m[0])));
  if (!trung.length) return;
  const manh = document.createDocumentFragment();
  let het = 0;
  for (const m of trung) {
    if (m.index > het) manh.append(chu.slice(het, m.index));
    const img = document.createElement('img');
    img.className = 'emo';
    img.src = duongDan(m[0]);
    img.alt = m[0];
    img.draggable = false;
    manh.append(img);
    het = m.index + m[0].length;
  }
  if (het < chu.length) manh.append(chu.slice(het));
  nut.replaceWith(manh);
}

function doiCay(goc) {
  if (goc.nodeType === Node.TEXT_NODE) return doiChu(goc);
  const duyet = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT);
  const ds = [];
  while (duyet.nextNode()) ds.push(duyet.currentNode);
  ds.forEach(doiChu);
}

export function theoDoiHinh(goc = document.body) {
  doiCay(goc);
  new MutationObserver(ds => {
    for (const d of ds) {
      if (d.type === 'characterData') doiChu(d.target);
      else d.addedNodes.forEach(n => n.isConnected && doiCay(n));
    }
  }).observe(goc, { childList: true, characterData: true, subtree: true });
}
