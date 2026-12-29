// Phần thưởng của con: bản đồ, khu vườn, nhãn dán gom về một chỗ.
import { hinh } from './hinh.js';
import { IG } from './hinh-game.js';
import { tinhVuon } from './vuon.js';
import { STICKER } from './mascot.js';
import { datVe } from '../tro/chung.js';

export function trangQua(app) {
  const { tienDo } = app;
  datVe('#/qua');
  const chang = Object.values(tienDo.chang).reduce((a, b) => a + b, 0);
  const the = (href, e, ten, mo) => `<a class="the" href="${href}">${hinh(e)}<span><b>${ten}</b><small>${mo}</small></span></a>`;
  app.goc.innerHTML = `
    <div class="ux trang-qua">
      <h1>Quà của con</h1>
      <p class="tong-sao">${IG.sao}${Number(tienDo.sao)} sao</p>
      <div class="qua-ds">
        ${the('#/ban-do', '🗺', 'Bản đồ', `Con đã đi ${chang} chặng`)}
        ${the('#/vuon', '🌳', 'Khu vườn', `Vườn có ${tinhVuon(tienDo.soPhien).lon} cây`)}
        ${the('#/nhan-dan', '🏅', 'Nhãn dán', `Đã mở ${Math.min(Number(tienDo.soPhien), STICKER.length)}/${STICKER.length}`)}
      </div>
    </div>`;
}
