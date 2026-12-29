// Thanh bên cho máy tính (Lucian #417) và thanh dock dính đáy cho điện thoại.
// Lucian UX/UI Prompt #417 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/
import { ICON } from './icons.js';
import { IG } from './hinh-game.js';
import { mam } from './mascot.js';
import { monDangXem } from '../tro/chung.js';

// Cột thứ tư là tên ngắn ở dock điện thoại; không có thì chỉ hiện ở thanh bên.
const MUC = [
  ['#/', 'nha', 'Trang nhà', 'Nhà'],
  ['#/mon/toan', 'toan', 'Toán', 'Toán'],
  ['#/mon/tiengViet', 'tiengViet', 'Tiếng Việt', 'Tiếng Việt'],
  ['#/mon/tiengAnh', 'tiengAnh', 'Tiếng Anh', 'Tiếng Anh'],
  ['#/qua', 'qua', 'Quà của con', 'Quà'],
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
          ${MUC.map(([href, icon, ten]) => `<li><a class="u417-it" href="${href}" title="${ten}">${IG[icon] || ICON[icon]}<span class="u417-lb">${ten}</span></a></li>`).join('')}
        </ul>
        <button class="u417-tg" type="button" aria-expanded="true" aria-label="Thu gọn menu"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2.5 4 6l3.5 3.5"/></svg></button>
      </aside>
    </div>`);
  khung.insertAdjacentHTML('beforeend', `
    <nav class="ux dock" aria-label="Menu dưới">
      ${MUC.filter(m => m[3]).map(([href, icon, , ngan]) => `<a href="${href}">${IG[icon]}<span>${ngan}</span></a>`).join('')}
    </nav>`);

  const ben = khung.querySelector('.u417'), tg = ben.querySelector('.u417-tg');
  tg.onclick = () => {
    const gon = ben.classList.toggle('is-rail');
    tg.setAttribute('aria-expanded', String(!gon));
    tg.setAttribute('aria-label', gon ? 'Mở rộng menu' : 'Thu gọn menu');
  };

  const pl = ben.querySelector('.u417-pl');
  return function chon() {
    const hash = location.hash || '#/';
    // Đang ở trò chơi hay tập đọc thì vẫn sáng môn tương ứng.
    const hien = /^#\/(ban-do|vuon|nhan-dan)/.test(hash) ? '#/qua' : hash.startsWith('#/doc') ? '#/mon/tiengViet' : hash.startsWith('#/tro/') && monDangXem() ? `#/mon/${monDangXem()}` : hash;
    for (const a of khung.querySelectorAll('.u417-it, .dock a')) {
      if (a.getAttribute('href') === hien) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    const trai = ben.querySelector('[aria-current]');
    pl.style.opacity = trai ? 1 : 0;
    if (trai) pl.style.setProperty('--py', trai.parentNode.offsetTop + 'px');
  };
}
