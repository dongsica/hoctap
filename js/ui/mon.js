// Trang của một môn, chia ba nhóm: Học, Luyện, Chơi. Chỉ có bài của đúng lớp.
import { MON } from '../session.js';
import { TRO } from './tro-choi.js';
import { hinh } from './hinh.js';
import { IG } from './hinh-game.js';
import { thanhMuc, ganMuc, datVe } from '../tro/chung.js';
import { TEN_MUC, goiYMuc } from '../muc.js';

const LUYEN = ['danh-van', 'chinh-ta', 'tap-to', 'tap-doc', 'luyen-noi', 'cuu-chuong'];

export function hoatDong(mon, lop) {
  const ds = TRO.filter(t => t.mon === mon && (!t.lop || t.lop.includes(lop)))
    .map(t => ({ ...t, href: `#/tro/${t.id}${t.kieu ? '/' + t.kieu : ''}` }));
  if (mon === 'tiengViet') ds.splice(lop === 1 ? 2 : 1, 0, { id: 'tap-doc', href: '#/doc', ten: 'Tập đọc', mo: 'Đọc bài, học ca dao', hinh: '📖', mau: '#119C72' });
  if (mon === 'tiengAnh') ds.push({ id: 'luyen-noi', href: '#/tro/luyen-noi/anh', ten: 'Luyện nói', mo: 'Ghi âm, nghe lại', hinh: '🎤', mau: '#D93A55' });
  return ds;
}

export function trangMon(app, mon) {
  if (!Object.hasOwn(MON, mon)) { location.hash = '#/'; return; }
  datVe(`#/mon/${mon}`);
  const { tienDo } = app, ds = hoatDong(mon, tienDo.lop), goiY = goiYMuc(tienDo);
  const nhom = (ten, cac) => cac.length ? `<h2>${ten}</h2><div class="luoi-the">${cac.map(t => `<a class="the-to" href="${t.href}" style="--m:${t.mau}">
    ${hinh(t.hinh, 'bieu-tuong')}<b>${t.ten}</b><small>${t.mo}</small></a>`).join('')}</div>` : '';
  app.goc.innerHTML = `
    <div class="ux trang-mon ${mon}">
      <header class="bia-mon">${IG[mon]}<div><h1>${MON[mon]}</h1><p>Lớp ${Number(tienDo.lop)} · chặng ${(tienDo.chang[mon] || 0) + 1}</p></div></header>
      <a class="nut chinh rong hoc-ngay" href="#/hoc/${mon}">${IG.choi} Học 10 câu</a>
      ${thanhMuc(tienDo)}
      ${goiY ? `<section class="the"><p>${goiY > tienDo.muc ? 'Con làm tốt quá!' : 'Mấy buổi này hơi khó với con.'} Thử mức <b>${TEN_MUC[goiY - 1]}</b> nhé?</p><button type="button" class="nut chinh" id="doi-muc">Đổi mức</button></section>` : ''}
      ${tienDo.nhatKy.length ? '' : '<p><a class="nut rong" href="#/hoc/do">Chưa biết chọn mức nào? Làm thử 10 câu</a></p>'}
      ${nhom('Luyện', ds.filter(t => LUYEN.includes(t.id)))}
      ${nhom('Chơi', ds.filter(t => !LUYEN.includes(t.id)))}
    </div>`;
  ganMuc(app, () => trangMon(app, mon));
  const doi = app.goc.querySelector('#doi-muc');
  if (doi) doi.onclick = () => { tienDo.muc = goiY; app.luu(); trangMon(app, mon); };
}
