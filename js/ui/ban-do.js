// Bản đồ học: mỗi buổi học xong là đi thêm một chặng trên đường của môn đó.
import { MON } from '../session.js';
import { hinh } from './hinh.js';
import { thanhTab, tabs } from './lucian.js';

export const MOI_VUNG = 10;
const VUNG = [['Đồng cỏ', '🌷'], ['Rừng xanh', '🌲'], ['Bãi biển', '🐢'], ['Núi cao', '🦖'], ['Bầu trời', '🌈'], ['Vũ trụ', '🚀']];
let dangXem = 0;

// Vùng chứa chặng đang đi (đi hết các vùng thì quay vòng).
export const vungCua = da => {
  const thu = Math.floor(da / MOI_VUNG);
  return { thu, dau: thu * MOI_VUNG, ten: VUNG[thu % VUNG.length][0], hinh: VUNG[thu % VUNG.length][1] };
};

export function trangBanDo(app) {
  const { goc, tienDo } = app;
  const ids = Object.keys(MON);
  const mon = ids[dangXem];
  const da = tienDo.chang[mon] || 0;
  const v = vungCua(da);
  const chang = Array.from({ length: MOI_VUNG }, (_, i) => {
    const so = v.dau + i;
    const lech = [0, 1, 2, 1, 0, -1, -2, -1][i % 8];
    const noi = so < da ? `<span class="chang xong" aria-label="Chặng ${so + 1} đã xong">${hinh('⭐')}</span>`
      : so === da ? `<a class="chang nay" href="#/hoc/${mon}" aria-label="Học chặng ${so + 1}">${hinh('🐣')}<b>Đi tiếp</b></a>`
        : `<span class="chang khoa" aria-label="Chặng ${so + 1} chưa đến">${i === MOI_VUNG - 1 ? hinh('🎁') : so + 1}</span>`;
    return `<li style="--lech:${lech}">${noi}</li>`;
  }).join('');

  goc.innerHTML = `
    <div class="ux ban-do ${mon}">
      <h1>Bản đồ học</h1>
      ${thanhTab('mon-bd', 'Môn', Object.values(MON))}
      <section class="vung">
        <header>${hinh(v.hinh, 'bieu-tuong')}<div><h2>${v.ten}</h2><p>Đã đi ${da} chặng. Còn ${v.dau + MOI_VUNG - da} chặng nữa là tới vùng mới.</p></div></header>
        <ol class="duong">${chang}</ol>
      </section>
    </div>`;
  // Chặng 1 nằm dưới cùng nên phải cuộn tới; chờ sau khi app đưa trang về đầu.
  requestAnimationFrame(() => goc.querySelector('.chang.nay')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  tabs(goc.querySelector('#mon-bd'), dangXem, k => {
    dangXem = k;
    setTimeout(() => { if (location.hash === '#/ban-do') trangBanDo(app); }, 350);
  });
}
