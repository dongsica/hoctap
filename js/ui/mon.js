// Trang của một môn: học 10 câu, rồi các hoạt động của đúng môn và đúng lớp.
import { MON } from '../session.js';
import { TRO } from './tro-choi.js';
import { hinh } from './hinh.js';
import { ICON } from './icons.js';
import { thanhMuc, ganMuc, datVe } from '../tro/chung.js';

export const HINH_MON = { toan: '🧮', tiengViet: '📚', tiengAnh: '💬' };

export function hoatDong(mon, lop) {
  const ds = TRO.filter(t => t.mon === mon && (!t.lop || t.lop.includes(lop)))
    .map(t => ({ ...t, href: `#/tro/${t.id}${t.kieu ? '/' + t.kieu : ''}` }));
  if (mon === 'tiengViet') ds.splice(lop === 1 ? 2 : 1, 0, { href: '#/doc', ten: 'Tập đọc', mo: 'Đọc bài, học thuộc ca dao', hinh: '📖', mau: '#119C72' });
  if (mon === 'tiengAnh') ds.push({ href: '#/tro/luyen-noi/anh', ten: 'Luyện nói tiếng Anh', mo: 'Nghe mẫu, ghi âm, nghe lại', hinh: '🎤', mau: '#D93A55' });
  return ds;
}

export function trangMon(app, mon) {
  if (!Object.hasOwn(MON, mon)) { location.hash = '#/'; return; }
  datVe(`#/mon/${mon}`);
  app.goc.innerHTML = `
    <div class="ux trang-mon ${mon}">
      <h1>${hinh(HINH_MON[mon], 'bieu-tuong')} ${MON[mon]}</h1>
      <a class="nut chinh rong hoc-ngay" href="#/hoc/${mon}">${ICON.choi} Học 10 câu</a>
      ${thanhMuc(app.tienDo)}
      <div class="luoi-the">${hoatDong(mon, app.tienDo.lop).map(t => `<a class="the-to" href="${t.href}" style="--m:${t.mau}">
        ${hinh(t.hinh, 'bieu-tuong')}<b>${t.ten}</b><small>${t.mo}</small></a>`).join('')}</div>
    </div>`;
  ganMuc(app, () => trangMon(app, mon));
}
