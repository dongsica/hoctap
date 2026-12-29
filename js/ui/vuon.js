// Khu vườn của Mầm: cây lớn dần theo số buổi học. Nghỉ học không làm cây héo.
import { hinh } from './hinh.js';

export const MOI_CAY = 3;
const LON = ['🌳', '🌻', '🌷', '🌲', '🍄', '🌵'];

// Số cây đã lớn và hình cây đang trồng dở.
export function tinhVuon(soPhien) {
  const lon = Math.floor(soPhien / MOI_CAY), tiep = soPhien % MOI_CAY;
  return { lon, tiep, mam: ['🌱', '🌿', '🌿'][tiep] };
}

export function trangVuon(app) {
  const { goc, tienDo } = app;
  const { lon, tiep, mam } = tinhVuon(tienDo.soPhien);
  const hien = Math.min(lon, 24);
  const cay = Array.from({ length: hien }, (_, i) => `<li>${hinh(LON[(lon - hien + i) % LON.length])}</li>`).join('');
  const khach = [[2, '🦋'], [5, '🐝'], [8, '🐞'], [12, '🐥']].filter(([can]) => lon >= can).map(([, e]) => hinh(e, 'khach')).join('');
  goc.innerHTML = `
    <div class="ux vuon">
      <h1>Khu vườn của ${tienDo.ten ? 'bé' : 'bạn'}</h1>
      <section class="the dang-trong">${hinh(mam, 'bieu-tuong')}
        <div><strong>Cây đang trồng</strong><p>Học thêm ${MOI_CAY - tiep} buổi nữa là cây lớn.</p>
        <progress max="${MOI_CAY}" value="${tiep}">${tiep}/${MOI_CAY}</progress></div></section>
      <section class="dat">
        <div class="troi">${hinh('🌞')}<span>${khach}</span></div>
        ${lon ? `<ul>${cay}</ul>` : '<p>Vườn còn trống. Học một buổi để gieo hạt đầu tiên nhé.</p>'}
      </section>
      <p class="mo">Vườn có ${lon} cây.</p>
      <a class="nut chinh rong" href="#/">Đi học để tưới cây</a>
    </div>`;
}
