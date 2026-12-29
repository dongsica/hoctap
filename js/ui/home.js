// Trang nhà "Hôm nay": một nút chơi lớn, ba nhiệm vụ trong ngày, vài trò hay chơi.
import { denHan, ngay } from '../srs.js';
import { MON } from '../session.js';
import { dsBe, theBe } from '../storage.js';
import { mam } from './mascot.js';
import { esc } from './dom.js';
import { hinh } from './hinh.js';
import { huongDan } from './lucian2.js';
import { ICON } from './icons.js';
import { IG } from './hinh-game.js';
import { hoatDong } from './mon.js';
import { datVe } from '../tro/chung.js';
import { hetLuot } from '../muc.js';

const BUOC = [
  ['.nut-choi', 'Bắt đầu học', 'Bấm nút to này để làm 10 câu.'],
  ['.nhiem-vu', 'Nhiệm vụ', 'Làm đủ ba việc thì rương quà mở ra.'],
  ['.dock, .u417-nav', 'Chọn môn', 'Muốn học môn nào thì bấm môn đó.'],
  ['.bome', 'Dành cho bố mẹ', 'Đổi lớp, xem phần con hay sai, sao lưu.']
];

// Môn đã đi ít chặng nhất thì mời học trước.
export const monNenHoc = chang => Object.keys(MON).reduce((a, b) => ((chang[b] || 0) < (chang[a] || 0) ? b : a));

export function nhiemVu(tienDo, homNay) {
  const nay = tienDo.nhatKy.filter(x => x.ngay === homNay);
  return [
    ['Học xong một buổi 10 câu', Math.min(1, nay.length), 1],
    ['Học hai môn khác nhau', Math.min(2, new Set(nay.map(x => x.mon)).size), 2],
    ['Đúng 8 câu trong một buổi', Math.min(8, Math.max(0, ...nay.map(x => x.dung))), 8]
  ];
}

const NHANH = { 1: ['danh-van', 'nhan-biet', 'tap-to/chu'], 2: ['chinh-ta', 'cuu-chuong', 'nhan-biet'], 3: ['cuu-chuong', 'chinh-ta', 'xep-chu'], 4: ['cuu-chuong', 'xep-chu', 'the-tu'], 5: ['cuu-chuong', 'xep-chu', 'the-tu'] };

export function trangChu(app) {
  const { goc, tienDo } = app;
  datVe('#/');
  const homNay = ngay(), lop = Number(tienDo.lop);
  const be = theBe(dsBe().chon);
  const mon = monNenHoc(tienDo.chang);
  const nv = nhiemVu(tienDo, homNay), du = nv.every(([, da, can]) => da >= can);
  const canOn = denHan(tienDo.onLai.filter(x => (x.cau.lop || 2) === lop), homNay).length;
  const het = hetLuot(tienDo, homNay);
  const loi = het ? 'Hôm nay học đủ rồi, mình nghỉ mắt nhé!' : du ? 'Con mở được rương rồi, giỏi quá!' : canOn ? `Có ${canOn} câu đang chờ con ôn lại.` : nv[0][1] ? 'Thêm một chút nữa nào!' : 'Mình cùng chơi nhé!';
  const tatCa = Object.keys(MON).flatMap(m => hoatDong(m, lop));
  const nhanh = NHANH[lop].map(id => tatCa.find(t => t.id === id || t.href === `#/tro/${id}`)).filter(Boolean);

  goc.innerHTML = `
    <div class="ux nha">
      <header class="hud">
        <a class="doi-be" href="#/ho-so" aria-label="Đổi bé. Đang là ${esc(be.ten)}">${hinh(be.hinh)}</a>
        <div><h1>${tienDo.ten ? esc(tienDo.ten) : 'Bạn nhỏ'}</h1><p>Lớp ${lop}</p></div>
        <span class="huy-hieu" aria-label="${Number(tienDo.sao)} sao">${IG.sao}${Number(tienDo.sao)}</span>
        <a class="nut nho bome" href="#/phu-huynh" aria-label="Dành cho bố mẹ">${ICON.boMe}</a>
      </header>
      <div class="loi-mam">${mam()}<p>${loi}</p></div>
      ${het ? '' : `<a class="nut-choi" href="#/hoc/${mon}">${IG[mon]}<span><b>Chơi tiếp</b><small>${MON[mon]} · 10 câu</small></span><i>${IG.choi}</i></a>`}
      <section class="the nhiem-vu">
        <h2>Nhiệm vụ hôm nay ${du ? IG.ruong.replace('class="ig"', 'class="ig mo-ruong"') : IG.ruong}</h2>
        <ul>${nv.map(([ten, da, can]) => `<li>${da >= can ? IG.xong : IG.chua}<span>${ten}</span><small>${da}/${can}</small></li>`).join('')}</ul>
      </section>
      <section class="choi-nhanh"><h2>Trò con hay chơi</h2>
        <div class="tron-luoi">${nhanh.map(t => `<a href="${t.href}" style="--m:${t.mau}"><i>${hinh(t.hinh)}</i>${t.ten}</a>`).join('')}</div>
      </section>
    </div>`;
  // Lần đầu vào trang nhà thì tự chỉ dẫn.
  if (!tienDo.daHuongDan) {
    tienDo.daHuongDan = true;
    app.luu();
    setTimeout(() => { if (!location.hash || location.hash === '#/') huongDan(BUOC, () => {}); }, 400);
  }
}
