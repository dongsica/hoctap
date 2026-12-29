// Công cụ Thẻ từ vựng: lật thẻ tiếng Anh – tiếng Việt theo lớp đang chọn.
import { bao } from '../ui/bao.js';
import { dauTrang, tronMang, tuVung, thuongSao, themMuc } from './chung.js';
import { thongSo, mucCua } from '../muc.js';
import { esc } from '../ui/dom.js';
import { hinh } from '../ui/hinh.js';
import { ICON } from '../ui/icons.js';
import { docTiengAnh } from '../sound.js';

// Chồng thẻ: phần tử đầu là thẻ đang xem.
// nho = true: con đã nhớ nên bỏ thẻ đầu. nho = false: ôn thêm nên đưa thẻ đầu xuống cuối chồng.
export function xepLai(chong, nho) {
  if (!chong.length) return [];
  return nho ? chong.slice(1) : [...chong.slice(1), chong[0]];
}

const loiThe = (the, lat) =>
  lat
    ? `${the.en} nghĩa là ${the.vi || 'chưa có nghĩa'}. Bấm để xem lại từ.`
    : `Thẻ từ ${the.en}. Bấm để xem nghĩa.`;

export function trang(app) {
  // Mỗi lượt một chồng nhỏ vừa sức, lấy ngẫu nhiên trong từ vựng của lớp.
  const tu = tronMang(tuVung(app.dsDang, app.tienDo.lop)).slice(0, thongSo(app.tienDo.lop, mucCua(app.tienDo)).soThe);
  const tong = tu.length;
  app.goc.innerHTML = `<div class="ux tro tro-the-tu">${dauTrang('Thẻ từ vựng')}<div class="tro-the-tu-than"></div></div>`;
  themMuc(app, () => trang(app));
  const root = app.goc.querySelector('.tro-the-tu');
  const noi = root.querySelector('.tro-the-tu-than');
  let chong = [...tu], lat = false, xong = false, daThuong = false, bao = '';

  function ve(focus = false) {
    if (xong) {
      noi.innerHTML = `
        <section class="the tro-the-tu-xong">
          ${hinh('🎉', 'tro-the-tu-mung')}
          <h2 tabindex="-1">Giỏi quá! Con đã nhớ hết ${tong} thẻ.</h2>
          <p>Con được thưởng thêm 2 sao.</p>
          <button type="button" class="nut chinh" data-viec="lai">${ICON.lamLai} Học lại từ đầu</button>
        </section>`;
      if (focus) noi.querySelector('h2').focus({ preventScroll: true });
      return;
    }
    const the = chong[0];
    const nho = tong - chong.length;
    const tiLe = Math.round((nho / tong) * 100);
    noi.innerHTML = `
      <div class="tro-the-tu-tien">
        <div class="tro-the-tu-vach" role="progressbar" aria-label="Tiến độ học thẻ" aria-valuemin="0" aria-valuemax="${tong}" aria-valuenow="${nho}" aria-valuetext="Đã nhớ ${nho} trên ${tong} thẻ">
          <i style="width:${tiLe}%"></i>
        </div>
        <span class="tro-the-tu-dem">Đã nhớ ${nho}/${tong}</span>
      </div>
      <button type="button" class="the tro-the-tu-the${lat ? ' lat' : ''}" data-viec="lat" aria-pressed="${lat}" aria-label="${esc(loiThe(the, lat))}">
        <span class="tro-the-tu-trong">
          <span class="tro-the-tu-mat tro-the-tu-truoc" aria-hidden="true">
            ${the.hinh ? `<span class="tro-the-tu-anh">${hinh(the.hinh, 'tro-the-tu-hinh')}</span>` : ''}
            <span class="tro-the-tu-chu">${esc(the.en)}</span>
            <span class="tro-the-tu-goi">Bấm để xem nghĩa</span>
          </span>
          <span class="tro-the-tu-mat tro-the-tu-sau" aria-hidden="true">
            <span class="tro-the-tu-nhan">Nghĩa tiếng Việt</span>
            <span class="tro-the-tu-nghia">${esc(the.vi || 'Chưa có nghĩa')}</span>
            <span class="tro-the-tu-tu-nho">${esc(the.en)}</span>
          </span>
        </span>
      </button>
      <div class="tro-the-tu-nut">
        <button type="button" class="nut" data-viec="nghe" aria-label="Nghe đọc từ ${esc(the.en)}">${ICON.loa}<span>Nghe</span></button>
        <button type="button" class="nut" data-viec="cham" aria-label="Nghe đọc chậm từ ${esc(the.en)}">🐢<span>Chậm</span></button>
        <button type="button" class="nut tro-the-tu-mui" data-viec="truoc" aria-label="Thẻ trước">${ICON.trai}</button>
        <button type="button" class="nut tro-the-tu-mui" data-viec="sau" aria-label="Thẻ sau">${ICON.phai}</button>
        <button type="button" class="nut" data-viec="tron">${ICON.tron}<span>Trộn thẻ</span></button>
      </div>
      <div class="tro-the-tu-nut tro-the-tu-quyet">
        <button type="button" class="nut chinh" data-viec="nho">${ICON.dung}<span>Con nhớ rồi</span></button>
        <button type="button" class="nut" data-viec="them">${ICON.lapLai}<span>Ôn thêm</span></button>
      </div>
      <p class="tro-the-tu-bao" role="status">${esc(bao)}</p>
      <p class="tro-the-tu-phim">Phím mũi tên trái, phải để chuyển thẻ. Phím cách để lật thẻ.</p>`;
    if (focus) noi.querySelector('.tro-the-tu-the').focus({ preventScroll: true });
  }

  function lam(viec) {
    if (viec !== 'nghe' && viec !== 'cham' && viec !== 'lat') window.speechSynthesis?.cancel();
    // Lật thẻ thì đổi ngay trên thẻ đang có để giữ hiệu ứng xoay.
    if (viec === 'lat') {
      if (!chong.length) return;
      lat = !lat;
      const theEl = noi.querySelector('.tro-the-tu-the');
      if (!theEl) return;
      theEl.classList.toggle('lat', lat);
      theEl.setAttribute('aria-pressed', String(lat));
      theEl.setAttribute('aria-label', loiThe(chong[0], lat));
      if (document.activeElement !== theEl) theEl.focus({ preventScroll: true });
      return;
    }
    if (viec === 'nghe' || viec === 'cham') {
      if (chong.length) bao = docTiengAnh(chong[0].en, viec === 'cham') ? '' : 'Máy này chưa có giọng đọc tiếng Anh.';
    } else if (viec === 'truoc') {
      if (chong.length > 1) chong = [chong[chong.length - 1], ...chong.slice(0, -1)];
      lat = false; bao = '';
    } else if (viec === 'sau' || viec === 'them') {
      chong = xepLai(chong, false); lat = false; bao = '';
    } else if (viec === 'nho') {
      chong = xepLai(chong, true); lat = false; bao = '';
      if (!chong.length) {
        xong = true;
        if (!daThuong) {
          daThuong = true;
          thuongSao(app, 2);
          bao(app, true, { chu: 'Con xem hết thẻ rồi, giỏi quá!' });
        }
      }
    } else if (viec === 'tron') {
      if (chong.length > 1) { chong = tronMang(chong); bao = 'Đã trộn thẻ.'; }
      lat = false;
    } else if (viec === 'lai') {
      chong = [...tu]; xong = false; daThuong = false; lat = false; bao = '';
    }
    ve(true);
  }

  if (!tong) {
    noi.innerHTML = `<p class="the tro-the-tu-chua-co">Lớp ${esc(app.tienDo.lop)} chưa có từ vựng tiếng Anh để học.</p>`;
    return;
  }

  root.addEventListener('click', e => {
    const nut = e.target instanceof Element ? e.target.closest('[data-viec]') : null;
    if (nut && root.contains(nut)) lam(nut.dataset.viec);
  });

  const onKey = e => {
    if (!root.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if (xong || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target instanceof Element ? e.target : null;
    if (t?.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); lam('truoc'); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); lam('sau'); }
    else if (e.key === ' ' || e.key === 'Space' || e.key === 'Spacebar' || e.code === 'Space') {
      if (t?.closest('button, a, summary')) return;
      e.preventDefault();
      lam('lat');
    }
  };
  document.addEventListener('keydown', onKey);

  ve();
}
