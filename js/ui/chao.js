// Lần đầu mở app: chào mừng → phụ huynh → mấy bé → từng bé. '#/chao/them' chỉ thêm một bé.
import { dsBe, theBe, themBe, chonBe, xoaBe, doc, ghi, kiemTraSaoLuu, HINH_BE, TOI_DA_BE } from '../storage.js';
import { esc } from './dom.js';
import { hinh } from './hinh.js';
import { mam } from './mascot.js';
import { coMa, trangKhoa } from './khoa.js';

const KHOA_BOME = 'on-bai-bome';
export const tenBoMe = () => localStorage.getItem(KHOA_BOME) || '';

export function trangChao(app, che) {
  const them = che === 'them';
  if (them && !dsBe().ds.map(theBe).some(b => !b.xong) && dsBe().ds.length >= TOI_DA_BE) { location.hash = '#/ho-so'; return; }
  let tong = 1, so = 1;

  const khung = (than, buoc) => {
    app.goc.innerHTML = `<div class="ux chao-mung">${buoc === undefined ? '' : `<div class="buoc-cham" aria-label="Bước ${buoc + 1} trên 3">${[0, 1, 2].map(k => `<i class="${k === buoc ? 'nay' : ''}"></i>`).join('')}</div>`}${than}</div>`;
    window.scrollTo(0, 0);
    return app.goc.querySelector('.chao-mung');
  };

  function chao() {
    const goc = khung(`${mam()}<h1>Ôn bài cùng Mầm</h1><p>Mỗi ngày 10 phút, bố mẹ học cùng con.</p>
      <button type="button" class="nut chinh" data-di>Bắt đầu cho nhà mình</button>
      <label class="nut">Đã dùng rồi? Nhập file sao lưu<input type="file" accept=".json,application/json" hidden></label>
      <p role="status" data-bao></p><p><a href="#/nguon">Nguồn và giấy phép</a></p>`);
    goc.querySelector('[data-di]').onclick = boMe;
    goc.querySelector('input').onchange = async e => {
      try {
        const d = kiemTraSaoLuu(JSON.parse(await e.target.files[0].text()));
        ghi({ ...d, daBatDau: true });
        app.tienDo = doc();
        location.hash = '#/ho-so';
      } catch {
        goc.querySelector('[data-bao]').textContent = 'Không đọc được file này. Hãy chọn đúng file sao lưu của app.';
      }
    };
  }

  function boMe() {
    const goc = khung(`<h1>Chào phụ huynh</h1><p>Tài khoản chỉ nằm trên máy này: không email, không gửi dữ liệu đi đâu.</p>
      <form><p class="nhan-o"><label for="ten-bome">Tên của bố hoặc mẹ (không bắt buộc)</label></p>
      <input id="ten-bome" type="text" maxlength="30" autocomplete="off" value="${esc(tenBoMe())}">
      <p>${coMa() ? 'Máy đã có mã của bố mẹ.' : 'Bước sau đặt mã 4 số để con không tự vào phần của bố mẹ.'}</p>
      <button type="submit" class="nut chinh rong">Tiếp tục</button></form>`, 0);
    goc.querySelector('form').onsubmit = e => {
      e.preventDefault();
      localStorage.setItem(KHOA_BOME, goc.querySelector('#ten-bome').value.trim().slice(0, 30));
      if (coMa()) return mayBe();
      trangKhoa(app, mayBe);
    };
  }

  function mayBe() {
    const goc = khung(`<h1>Nhà mình có mấy bé?</h1><p>Mỗi bé một góc học riêng, đúng lớp của mình.</p>
      <div class="chon-o">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}">${n}</button>`).join('')}</div>`, 1);
    goc.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => { tong = Number(b.dataset.n); so = 1; be(); }));
  }

  function be() {
    let lop = 0, ava = HINH_BE[(so - 1 + dsBe().ds.length - 1) % HINH_BE.length];
    const goc = khung(`<h1>${them ? 'Thêm một bé' : `Bé thứ ${so}${tong > 1 ? ` trên ${tong}` : ''}`}</h1>
      <form class="the"><p class="nhan-o"><label for="ten-be">Tên ở nhà của con</label></p>
      <input id="ten-be" type="text" maxlength="30" autocomplete="off" placeholder="Ví dụ: Na, Bin">
      <p class="nhan-o">Con chọn hình của mình</p>
      <div class="chon-o" role="radiogroup" aria-label="Hình của bé">${HINH_BE.map(e => `<button type="button" role="radio" aria-checked="${e === ava}" data-hinh="${e}">${hinh(e)}</button>`).join('')}</div>
      <p class="nhan-o">Con học lớp mấy?</p>
      <div class="chon-o" role="radiogroup" aria-label="Lớp">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="false" data-lop="${n}">${n}</button>`).join('')}</div>
      <p role="status" data-bao></p>
      <button type="submit" class="nut chinh rong">${so < tong ? 'Bé tiếp theo' : 'Xong, vào học'}</button></form>
      ${them ? '<button type="button" class="nut" data-huy>Huỷ</button>' : ''}`, them ? undefined : 2);
    const chon = (ten, gan) => goc.querySelectorAll(`[data-${ten}]`).forEach(b => (b.onclick = () => {
      goc.querySelectorAll(`[data-${ten}]`).forEach(x => x.setAttribute('aria-checked', String(x === b)));
      gan(b.dataset[ten]);
    }));
    chon('hinh', v => (ava = v));
    chon('lop', v => (lop = Number(v)));
    goc.querySelector('form').onsubmit = e => {
      e.preventDefault();
      if (!lop) { goc.querySelector('[data-bao]').textContent = 'Chọn lớp của con đã nhé.'; return; }
      // Dùng hồ sơ còn trống nếu có, không thì tạo thêm.
      const trong = dsBe().ds.map(theBe).find(b => !b.xong);
      if (trong) chonBe(trong.id); else themBe();
      ghi({ ...doc(), ten: goc.querySelector('#ten-be').value.trim().slice(0, 30), hinh: ava, lop, daBatDau: true });
      app.tienDo = doc();
      if (so < tong) { so++; be(); } else location.hash = '#/ho-so';
    };
    const huy = goc.querySelector('[data-huy]');
    if (huy) huy.onclick = () => {
      if (!theBe(dsBe().chon).xong) { xoaBe(dsBe().chon); app.tienDo = doc(); }
      location.hash = '#/ho-so';
    };
  }

  if (them) be(); else chao();
}
