// Thanh bên cho máy tính (Lucian #417) và thanh tab dưới cho điện thoại (Lucian #041).
// Lucian UX/UI Prompt #417, #041 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/
import { ICON } from './icons.js';
import { mam } from './mascot.js';

// Cột thứ tư là tên ngắn ở thanh dưới của điện thoại; không có thì chỉ hiện ở thanh bên.
const MUC = [
  ['#/', 'nha', 'Trang nhà', 'Nhà'],
  ['#/hoc/toan', 'toan', 'Toán'],
  ['#/hoc/tiengViet', 'tiengViet', 'Tiếng Việt'],
  ['#/hoc/tiengAnh', 'tiengAnh', 'Tiếng Anh'],
  ['#/doc', 'the', 'Tập đọc'],
  ['#/ban-do', 'banDo', 'Bản đồ', 'Bản đồ'],
  ['#/tro-choi', 'troChoi', 'Trò chơi', 'Trò chơi'],
  ['#/vuon', 'vuon', 'Khu vườn', 'Vườn'],
  ['#/nhan-dan', 'nhanDan', 'Nhãn dán', 'Nhãn dán'],
  ['#/ho-so', 'themNguoi', 'Đổi bé'],
  ['#/phu-huynh', 'boMe', 'Bố mẹ'],
  ['#/bat-dau', 'huongDan', 'Hướng dẫn']
];

export function dungKhung(khung) {
  khung.insertAdjacentHTML('afterbegin', `
    <div class="ux u417">
      <aside class="u417-sb" aria-label="Menu">
        <div class="u417-hd"><span class="u417-mk">${mam()}</span><b class="u417-lb">Ôn cùng Mầm</b></div>
        <ul class="u417-nav">
          <li class="u417-pl" aria-hidden="true"></li>
          ${MUC.map(([href, icon, ten]) => `<li><a class="u417-it" href="${href}" title="${ten}">${ICON[icon]}<span class="u417-lb">${ten}</span></a></li>`).join('')}
        </ul>
        <button class="u417-tg" type="button" aria-expanded="true" aria-label="Thu gọn menu"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2.5 4 6l3.5 3.5"/></svg></button>
      </aside>
    </div>`);
  khung.insertAdjacentHTML('beforeend', `
    <nav class="ux u041" aria-label="Menu dưới">
      <span class="u041-shadow" aria-hidden="true"></span><div class="u041-bar" aria-hidden="true"></div><span class="u041-bub" aria-hidden="true"></span>
      <ul class="u041-tabs">
        ${MUC.filter(m => m[3]).map(([href, icon, , ngan]) => `<li><a class="u041-tab" href="${href}"><span class="u041-ic">${ICON[icon]}</span><span class="u041-lab">${ngan}</span></a></li>`).join('')}
      </ul>
    </nav>`);

  const ben = khung.querySelector('.u417'), tg = ben.querySelector('.u417-tg');
  tg.onclick = () => {
    const gon = ben.classList.toggle('is-rail');
    tg.setAttribute('aria-expanded', String(!gon));
    tg.setAttribute('aria-label', gon ? 'Mở rộng menu' : 'Thu gọn menu');
  };

  const duoi = khung.querySelector('.u041'), pl = ben.querySelector('.u417-pl');
  let x = 0, v = 0, dich = 0, raf = 0;
  const datX = () => duoi.style.setProperty('--x', x.toFixed(2) + 'px');
  // Lò xo kéo vết lõm và nút tròn trượt cùng nhau.
  function buoc() {
    v += (dich - x) * 0.16 - v * 0.42;
    x += v;
    if (Math.abs(dich - x) > 0.3 || Math.abs(v) > 0.3) raf = requestAnimationFrame(buoc);
    else { x = dich; v = 0; raf = 0; }
    datX();
  }

  function chon(nhay) {
    const hien = (location.hash || '#/').replace(/^#\/tro\/.*/, '#/tro-choi').replace(/^#\/doc\/.*/, '#/doc');
    for (const a of khung.querySelectorAll('.u417-it, .u041-tab')) {
      if (a.getAttribute('href') === hien) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    const trai = ben.querySelector('[aria-current]');
    pl.style.opacity = trai ? 1 : 0;
    if (trai) pl.style.setProperty('--py', trai.parentNode.offsetTop + 'px');
    const t = duoi.querySelector('[aria-current]');
    duoi.classList.toggle('khong-chon', !t);
    if (!t || !t.offsetWidth) return;
    dich = t.parentNode.offsetLeft + t.offsetWidth / 2;
    if (nhay || !x || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { x = dich; datX(); } else if (!raf) raf = requestAnimationFrame(buoc);
  }
  window.addEventListener('resize', () => chon(true));
  return chon;
}
