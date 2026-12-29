// Lucian UX/UI Prompt #386 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#386
import { STICKER } from './mascot.js';

const TEN = ['Rùa', 'Cáo', 'Gấu trúc', 'Sư tử', 'Ếch', 'Cú', 'Bạch tuộc', 'Bướm', 'Hướng dương', 'Tên lửa', 'Bóng bay', 'Dưa hấu', 'Cá heo', 'Kỳ lân', 'Cầu vồng', 'Dâu tây', 'Chim cánh cụt', 'Tàu hỏa', 'Cánh diều', 'Cúp vàng'];
const MAU = [['#74C0FC', '#1C7ED6'], ['#FFA94D', '#E8590C'], ['#B197FC', '#6741D9'], ['#63E6BE', '#0CA678'], ['#FF8787', '#E03131'], ['#FFE066', '#F08C00']];

export function trangNhanDan({ goc, tienDo }) {
  const mo = Math.min(Number(tienDo.soPhien), STICKER.length);
  goc.innerHTML = `
    <div class="ux">
      <h1>Nhãn dán của bạn</h1>
      <p class="mo">Đã mở ${mo}/${STICKER.length}. Bấm vào nhãn đã mở để lật xem.</p>
      <div class="u386"><div class="u386-gd">
        ${STICKER.map((s, i) => {
          const khoa = i >= mo, [c1, c2] = MAU[i % MAU.length];
          return `<button type="button" class="u386-b ${khoa ? 'is-lock' : ''}" aria-label="${khoa ? 'Nhãn dán chưa mở' : TEN[i]}" ${khoa ? 'disabled' : 'aria-pressed="false"'}>
            <span class="u386-f"><span class="u386-m" style="--c1:${c1};--c2:${c2}">${khoa ? '🔒' : s}</span><b>${khoa ? '???' : TEN[i]}</b></span>
            <span class="u386-k" aria-hidden="true">Thưởng cho buổi học thứ ${i + 1}</span>
          </button>`;
        }).join('')}
      </div></div>
    </div>`;
  goc.querySelectorAll('.u386-b:not(.is-lock)').forEach(b => (b.onclick = () => b.setAttribute('aria-pressed', String(b.classList.toggle('is-flip')))));
}
