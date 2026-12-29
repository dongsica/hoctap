// Góc tập đọc: nghe đọc mẫu, đọc cùng bố mẹ, hỏi đọc hiểu, học thuộc lòng.
import { bao } from './bao.js';
import { BAI_DOC, baiCuaLop } from '../doc/bai.js';
import { esc } from './dom.js';
import { hinh } from './hinh.js';
import { IG } from './hinh-game.js';
import { ICON } from './icons.js';
import { coGiongViet, docTiengViet } from '../sound.js';
import { ngay, congNgay } from '../srs.js';
import { thanhMuc, ganMuc, dauTrang, tronMang } from '../tro/chung.js';
import { mucCua, TEN_MUC } from '../muc.js';

const chuCua = s => s.replace(/[.,:;!?“”]/g, '').toLowerCase();
export const demTieng = bai => bai.cau.join(' ').split(/\s+/).filter(x => chuCua(x)).length;

// Tiếng đọc sai được hẹn đọc lại sau 1, 3, 7 ngày; đúng đủ ba lần thì thôi.
export function capNhatTieng(ds, tu, dung, homNay) {
  const cu = ds.find(x => x.tu === tu), con = ds.filter(x => x.tu !== tu);
  if (!dung) return [...con, { tu, hen: congNgay(homNay, 1), buoc: 0 }].slice(-100);
  if (!cu || cu.buoc >= 2) return con;
  return [...con, { tu, buoc: cu.buoc + 1, hen: congNgay(homNay, [3, 7][cu.buoc]) }];
}

export function trangDoc(app, id) {
  const bai = baiCuaLop(app.tienDo.lop).find(b => b.id === id);
  if (bai) veBai(app, bai); else veDanhSach(app);
}

function veDanhSach(app) {
  const { goc, tienDo } = app, homNay = ngay(), muc = mucCua(tienDo);
  const ds = baiCuaLop(tienDo.lop);
  const den = tienDo.docSai.filter(x => x.hen <= homNay);
  const the = b => `<a class="the-to" href="#/doc/${b.id}" style="--m:${b.loai === 'tho' ? '#c97700' : ['#119C72', '#2F7BE0', '#D93A55'][b.muc - 1]}">
    ${hinh(b.loai === 'tho' ? '🌸' : '📖', 'bieu-tuong')}<b>${esc(b.ten)}</b><small>${b.loai === 'tho' ? 'Học thuộc lòng' : `${demTieng(b)} tiếng · ${TEN_MUC[b.muc - 1]}`}</small></a>`;
  goc.innerHTML = `
    <div class="ux tap-doc">
      <h1>Tập đọc</h1>
      ${thanhMuc(tienDo)}
      ${den.length ? `<section class="the"><h2>Đọc lại các tiếng này</h2><p class="mo">Đọc to từng tiếng. Đọc đúng thì bấm dấu tích.</p>
        <div class="tieng-lai">${den.map(x => `<span><b>${esc(x.tu)}</b><button type="button" data-dung="${esc(x.tu)}" aria-label="Đọc đúng ${esc(x.tu)}">${IG.xong}</button></span>`).join('')}</div></section>` : ''}
      <h2>Bài đọc</h2>
      <div class="luoi-the">${ds.filter(b => b.loai !== 'tho' && b.muc === muc).map(the).join('')}</div>
      <h2>Ca dao</h2>
      <div class="luoi-the">${ds.filter(b => b.loai === 'tho').map(the).join('')}</div>
    </div>`;
  ganMuc(app, () => veDanhSach(app));
  goc.querySelectorAll('[data-dung]').forEach(b => (b.onclick = () => {
    tienDo.docSai = capNhatTieng(tienDo.docSai, b.dataset.dung, true, homNay);
    app.luu();
    veDanhSach(app);
  }));
}

function veBai(app, bai) {
  const { goc, tienDo } = app;
  const coGiong = coGiongViet(), tho = bai.loai === 'tho';
  let danhDau = false, an = 0, batDau = 0;
  const hoi = bai.hoi.map(([cau, dung, ...sai]) => ({ cau, dung, chon: tronMang([dung, ...sai]) }));
  goc.innerHTML = `
    <div class="ux tro tap-doc">
      ${dauTrang(bai.ten, '#/doc')}
      <div class="hang doc-nut">
        ${coGiong ? `<button type="button" class="nut chinh" data-mau>${ICON.loa} Nghe cả bài</button>` : ''}
        <button type="button" class="nut" data-danh aria-pressed="false">Bố mẹ đánh dấu tiếng sai</button>
        ${tho ? '<button type="button" class="nut" data-an>Ẩn bớt chữ</button>' : '<button type="button" class="nut" data-gio>Bắt đầu đọc</button>'}
      </div>
      <p class="mo" role="status" data-bao>${coGiong ? 'Chạm vào một câu để nghe.' : 'Máy chưa có giọng đọc tiếng Việt. Nhờ bố mẹ đọc mẫu nhé.'}</p>
      <div class="the doc-bai ${tho ? 'tho' : ''} ${bai.loai}"></div>
      ${hoi.length ? `<h2>Đọc xong rồi trả lời</h2>${hoi.map((h, i) => `<section class="the doc-hoi"><p>${esc(h.cau)}</p>${h.chon.map(c => `<button type="button" class="nut rong" data-hoi="${i}" data-chon="${esc(c)}">${esc(c)}</button>`).join('')}</section>`).join('')}` : ''}
    </div>`;
  const khung = goc.querySelector('.doc-bai'), bao = goc.querySelector('[data-bao]');

  // Mỗi tiếng là một ô chạm được khi đánh dấu; khi học thuộc thì che dần.
  function veChu() {
    let k = 0;
    khung.innerHTML = bai.cau.map((c, i) => `<span class="doc-cau" data-cau="${i}">${c.split(' ').map(t => {
      const che = an && (k++ % 4) < an;
      const sai = tienDo.docSai.some(x => x.tu === chuCua(t));
      return `<span class="doc-tieng${che ? ' che' : ''}${sai ? ' sai' : ''}" data-tu="${esc(chuCua(t))}">${esc(t)}</span>`;
    }).join(' ')}</span>`).join(' ');
  }
  veChu();

  khung.onclick = e => {
    const tieng = e.target.closest('.doc-tieng'), cau = e.target.closest('.doc-cau');
    if (danhDau) {
      if (!tieng || !tieng.dataset.tu) return;
      const tu = tieng.dataset.tu, co = tienDo.docSai.some(x => x.tu === tu);
      tienDo.docSai = co ? tienDo.docSai.filter(x => x.tu !== tu) : capNhatTieng(tienDo.docSai, tu, false, ngay());
      app.luu();
      veChu();
    } else if (cau && coGiong) {
      khung.querySelectorAll('.doc-cau').forEach(x => x.classList.toggle('nghe', x === cau));
      docTiengViet(bai.cau[Number(cau.dataset.cau)]);
    }
  };
  const mau = goc.querySelector('[data-mau]');
  if (mau) mau.onclick = () => docTiengViet(bai.cau.join(' '));
  goc.querySelector('[data-danh]').onclick = e => {
    danhDau = !danhDau;
    e.currentTarget.setAttribute('aria-pressed', String(danhDau));
    khung.classList.toggle('danh-dau', danhDau);
    bao.textContent = danhDau ? 'Con đọc to. Bố mẹ chạm vào tiếng con đọc sai.' : 'Đã lưu. Các tiếng này sẽ được đọc lại vào ngày mai.';
  };
  const nutAn = goc.querySelector('[data-an]');
  if (nutAn) nutAn.onclick = () => {
    an = (an + 1) % 4;
    nutAn.textContent = an === 3 ? 'Hiện lại chữ' : 'Ẩn bớt chữ';
    veChu();
  };
  // Đo tốc độ: không hiện đồng hồ, không đếm ngược; kết quả chỉ xem trong phần Bố mẹ.
  const nutGio = goc.querySelector('[data-gio]');
  if (nutGio) nutGio.onclick = () => {
    if (!batDau) {
      batDau = Date.now();
      nutGio.textContent = 'Đọc xong';
      bao.textContent = 'Con đọc to cả bài, xong thì bấm “Đọc xong”.';
      return;
    }
    const giay = (Date.now() - batDau) / 1000;
    batDau = 0;
    nutGio.textContent = 'Đọc lại';
    // Nhanh hơn 300 tiếng/phút là bấm nhầm, không ghi.
    const tocDo = Math.round(demTieng(bai) / giay * 60);
    if (tocDo > 300) { bao.textContent = 'Nhanh quá, chưa ghi được. Con đọc to cả bài nhé.'; return; }
    tienDo.tocDo = [...tienDo.tocDo, { ngay: ngay(), bai: bai.ten, tocDo }].slice(-50);
    app.luu();
    bao.textContent = 'Con đọc xong rồi, giỏi quá! Bố mẹ xem tốc độ trong phần Bố mẹ.';
  };
  goc.querySelectorAll('[data-hoi]').forEach(b => (b.onclick = () => {
    const h = hoi[Number(b.dataset.hoi)], dung = b.dataset.chon === h.dung;
    b.classList.add(dung ? 'dung' : 'sai');
    if (dung) b.parentNode.querySelectorAll('button').forEach(x => (x.disabled = true));
    bao(app, dung);
  }));
}
