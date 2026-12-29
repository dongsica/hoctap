// Màn “Ai đang học?” hiện mỗi lần mở app: chạm vào hình để vào, tối đa 5 hồ sơ.
import { dsBe, theBe, TOI_DA_BE } from '../storage.js';
import { esc } from './dom.js';
import { hinh } from './hinh.js';
import { ICON } from './icons.js';
import { coMa, trangKhoa } from './khoa.js';

export function trangHoSo(app) {
  // Hồ sơ chưa cài đặt không hiện thành ô riêng, bấm “Thêm bé” là cài tiếp.
  const tat = dsBe().ds.map(theBe), ds = tat.filter(b => b.xong), trong = tat.find(b => !b.xong);
  const conCho = trong || tat.length < TOI_DA_BE;
  app.goc.innerHTML = `
    <div class="ux ho-so">
      <h1>Ai đang học?</h1>
      <div class="ds-be">
        ${ds.map(b => `<button type="button" class="be" data-be="${b.id}">
          <span class="be-ava mau-${b.id % 5}">${hinh(b.hinh)}</span><b>${esc(b.ten)}</b><small>Lớp ${b.lop}</small></button>`).join('')}
        ${conCho ? `<button type="button" class="be them" id="them-be"><span class="be-ava" aria-hidden="true">+</span><b>Thêm bé</b><small>Tối đa ${TOI_DA_BE}</small></button>` : ''}
      </div>
      ${ds.length ? `<p><a class="quan-ly" href="#/phu-huynh">${ICON.boMe} Quản lý hồ sơ</a></p>` : ''}
    </div>`;
  app.goc.querySelectorAll('[data-be]').forEach(b => (b.onclick = () => app.doiBe('chon', Number(b.dataset.be))));
  const them = app.goc.querySelector('#them-be');
  if (!them) return;
  const tao = () => (trong ? app.doiBe('chon', trong.id) : app.doiBe('them'));
  them.onclick = () => (coMa() ? trangKhoa(app, tao) : tao());
}
