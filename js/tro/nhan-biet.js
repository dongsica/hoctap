// Bé nhận biết: xem ảnh thật, nghe tên, chơi đố tìm. Không cần biết chữ.
import { bao } from '../ui/bao.js';
import { dauTrang, tronMang, themMuc, thuongSao } from './chung.js';
import { mucCua } from '../muc.js';
import { esc } from '../ui/dom.js';
import { ICON } from '../ui/icons.js';
import { coGiongViet, docTiengViet, docTiengAnh } from '../sound.js';

const SO_CAU = 8;
const anh = m => `assets/nhan-biet/${m.id}.jpg`;
let kho, tieng = 'vi', nhom = '';

export const cauDo = (m, t) => (t === 'en' ? `Where is the ${m.en}?` : `${m.vi[0].toUpperCase()}${m.vi.slice(1)} đâu?`);

// Một câu đố: ảnh đúng cùng vài ảnh khác trong nhóm, đã trộn.
export function raDe(ds, dung, soAnh) {
  return tronMang([dung, ...tronMang(ds.filter(x => x.id !== dung.id)).slice(0, soAnh - 1)]);
}

const noi = (chu, cham) => (tieng === 'en' ? docTiengAnh(chu, cham) : docTiengViet(chu));
const ten = m => (tieng === 'en' ? m.en : m.vi);
// Máy không đọc được thì bố mẹ đọc giúp.
const coGiong = () => (tieng === 'en' ? !!window.speechSynthesis : coGiongViet());

export async function trang(app) {
  const hash = location.hash;
  if (!kho) {
    kho = await (await fetch('data/nhan-biet.json')).json();
    // Tải nền cả bộ ảnh để lần sau mất mạng vẫn xem được.
    kho.forEach(m => fetch(anh(m)).catch(() => {}));
  }
  if (location.hash !== hash) return;
  if (nhom) veNhom(app); else veChon(app);
}

function khung(app, tieuDe, than) {
  app.goc.innerHTML = `<div class="ux tro nhan-biet">${dauTrang(tieuDe)}
    <div class="hang nb-tieng" role="group" aria-label="Chọn tiếng">
      ${[['vi', 'Tiếng Việt'], ['en', 'Tiếng Anh']].map(([k, t]) => `<button type="button" class="nut" data-tieng="${k}" aria-pressed="${tieng === k}">${t}</button>`).join('')}
    </div>${than}</div>`;
  return app.goc.querySelector('.nhan-biet');
}
const ganTieng = (goc, veLai) => goc.querySelectorAll('[data-tieng]').forEach(b => (b.onclick = () => { tieng = b.dataset.tieng; veLai(); }));

function veChon(app) {
  const cac = [...new Set(kho.map(m => m.nhom))];
  const goc = khung(app, 'Bé nhận biết', `<div class="nb-luoi">${cac.map(n =>
    `<button type="button" class="the nb-o" data-nhom="${esc(n)}"><img src="${anh(kho.find(m => m.nhom === n))}" alt="" loading="lazy"><b>${esc(n)}</b></button>`).join('')}</div>`);
  ganTieng(goc, () => veChon(app));
  goc.querySelectorAll('[data-nhom]').forEach(b => (b.onclick = () => { nhom = b.dataset.nhom; veNhom(app); }));
}

function veNhom(app) {
  const ds = kho.filter(m => m.nhom === nhom);
  const goc = khung(app, nhom, `
    <div class="hang nb-nut"><button type="button" class="nut" data-ve>Nhóm khác</button><button type="button" class="nut chinh" data-do>Chơi đố tìm</button></div>
    <p class="mo">${coGiong() ? 'Chạm vào ảnh để nghe tên.' : 'Máy chưa có giọng đọc. Chạm vào ảnh, bố mẹ đọc tên giúp con.'}</p>
    <div class="the nb-to" hidden><img alt=""><b role="status"></b>${tieng === 'en' ? '<button type="button" class="nut" data-cham>🐢 Nghe chậm</button>' : ''}</div>
    <div class="nb-luoi">${ds.map(m => `<button type="button" class="the nb-o" data-id="${m.id}"><img src="${anh(m)}" alt="${esc(ten(m))}" loading="lazy"></button>`).join('')}</div>`);
  ganTieng(goc, () => veNhom(app));
  goc.querySelector('[data-ve]').onclick = () => { nhom = ''; veChon(app); };
  goc.querySelector('[data-do]').onclick = () => choi(app, ds);
  const to = goc.querySelector('.nb-to');
  goc.querySelectorAll('[data-id]').forEach(b => (b.onclick = () => {
    const m = ds.find(x => x.id === b.dataset.id);
    to.hidden = false;
    to.querySelector('img').src = anh(m);
    to.querySelector('img').alt = ten(m);
    to.querySelector('b').textContent = ten(m);
    to.scrollIntoView({ block: 'nearest' });
    noi(ten(m));
    const cham = to.querySelector('[data-cham]');
    if (cham) cham.onclick = () => noi(ten(m), true);
  }));
}

function choi(app, ds) {
  const cac = tronMang(ds).slice(0, SO_CAU);
  let i = 0, dungNgay = 0;
  function ve() {
    if (!app.goc.querySelector('.nhan-biet')) return;
    if (i >= cac.length) {
      thuongSao(app, 2);
      const goc = khung(app, nhom, `<section class="the nb-xong"><h2>Giỏi quá!</h2><p>Con tìm đúng ngay ${dungNgay}/${cac.length} ảnh và được thêm 2 sao.</p>
        <button type="button" class="nut chinh rong" data-lai>Chơi lại</button><button type="button" class="nut rong" data-ve>Xem ảnh</button></section>`);
      ganTieng(goc, () => choi(app, ds));
      goc.querySelector('[data-lai]').onclick = () => choi(app, ds);
      goc.querySelector('[data-ve]').onclick = () => veNhom(app);
      return;
    }
    const m = cac[i], de = raDe(ds, m, mucCua(app.tienDo) + 1);
    const goc = khung(app, nhom, `
      <div class="the nb-hoi"><button type="button" class="nut" data-nghe aria-label="Nghe lại câu hỏi">${ICON.loa}</button><b>${esc(cauDo(m, tieng))}</b>${tieng === 'en' ? '<button type="button" class="nut" data-cham aria-label="Nghe chậm">🐢</button>' : ''}</div>
      ${coGiong() ? '' : '<p class="mo">Máy chưa có giọng đọc. Bố mẹ đọc câu hỏi giúp con.</p>'}
      <div class="nb-luoi nb-do">${de.map((x, k) => `<button type="button" class="the nb-o" data-id="${x.id}" aria-label="Ảnh ${k + 1}"><img src="${anh(x)}" alt=""></button>`).join('')}</div>
      <p class="mo">Câu ${i + 1}/${cac.length}</p>`);
    themMuc(app, ve);
    ganTieng(goc, ve);
    const hoi = () => noi(cauDo(m, tieng));
    goc.querySelector('[data-nghe]').onclick = hoi;
    const cham = goc.querySelector('[data-cham]');
    if (cham) cham.onclick = () => noi(cauDo(m, tieng), true);
    hoi();
    let sai = false;
    goc.querySelectorAll('[data-id]').forEach(b => (b.onclick = () => {
      const dung = b.dataset.id === m.id;
      bao(app, dung);
      b.classList.add(dung ? 'dung' : 'sai');
      if (!dung) { sai = true; return; }
      goc.querySelectorAll('[data-id]').forEach(x => (x.disabled = true));
      if (!sai) dungNgay++;
      noi(ten(m));
      setTimeout(() => { if (goc.isConnected) { i++; ve(); } }, 1400);
    }));
  }
  ve();
}
