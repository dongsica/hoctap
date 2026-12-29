// Trang nhà: lời chào, mục tiêu hôm nay, ba môn học, góc khám phá.
import { denHan, ngay } from '../srs.js';
import { MON } from '../session.js';
import { dsBe, theBe } from '../storage.js';
import { mam } from './mascot.js';
import { esc } from './dom.js';
import { hinh } from './hinh.js';
import { huongDan } from './lucian2.js';
import { ICON } from './icons.js';
import { tinhVuon, MOI_CAY } from './vuon.js';
import { HINH_MON } from './mon.js';
import { thanhMuc, ganMuc, datVe } from '../tro/chung.js';
import { TEN_MUC, goiYMuc, hetLuot } from '../muc.js';

// Các bước chỉ dẫn trên trang nhà; phần nào không hiện trên màn hình thì bỏ qua.
const BUOC = [
  ['.doi-be', 'Hồ sơ của con', 'Bấm vào đây để đổi sang con khác hoặc thêm con.'],
  ['.mon.toan', 'Bắt đầu học', 'Chọn một môn. Mỗi buổi 10 câu.'],
  ['.chon-muc', 'Chọn mức', 'Bắt đầu từ Dễ. Bé làm tốt thì tăng lên Vừa, Khó.'],
  ['.u417-it[href="#/phu-huynh"], .chao .bome', 'Dành cho bố mẹ', 'Đổi lớp, xem phần con hay sai, sao lưu.']
];


export function trangChu(app) {
  const { goc, tienDo } = app;
  datVe('#/');
  const homNay = ngay();
  const lop = Number(tienDo.lop);
  const canOn = mon => denHan(tienDo.onLai.filter(x => (x.cau.mon || 'toan') === mon && (x.cau.lop || 2) === lop), homNay).length;
  const daHoc = tienDo.nhatKy.filter(x => x.ngay === homNay).length;
  const be = theBe(dsBe().chon);
  const goiY = goiYMuc(tienDo), lop0 = tienDo.muc;
  const phu = { toan: `Lớp ${lop} · học kì ${Number(tienDo.hocKi)}`, tiengViet: 'Đọc và viết đúng', tiengAnh: 'Nghe và chọn' };
  const baMon = `<div class="ba-mon">
        ${Object.entries(MON).map(([id, ten]) => `
          <a class="mon ${id}" href="#/mon/${id}">
            <span class="hinh-mon">${hinh(HINH_MON[id])}</span>
            <b>${ten}</b>
            <small>${canOn(id) ? `${canOn(id)} câu đang chờ ôn lại` : phu[id]}</small>
            <span class="di">Vào ${ICON.choi}</span>
          </a>`).join('')}
      </div>`;
  goc.innerHTML = `
    <div class="ux nha">
      <header class="chao">
        <a class="doi-be" href="#/ho-so" aria-label="Đổi hồ sơ. Đang là ${esc(be.ten)}, lớp ${lop}">${hinh(be.hinh)}<span>Đổi bé</span></a>
        <div><h1>Chào ${tienDo.ten ? esc(tienDo.ten) : 'bạn nhỏ'}!</h1>
        <p>Lớp ${lop}${daHoc ? ' · hôm nay đã học, giỏi quá!' : ''}</p></div>
        <span class="diem">${hinh('⭐')} ${Number(tienDo.sao)}</span>
        <a class="nut nho bome" href="#/phu-huynh" aria-label="Dành cho bố mẹ">${ICON.boMe}<span>Bố mẹ</span></a>
      </header>
      ${baMon}
      <div class="cua-con">
        <a class="the" href="#/ban-do">${hinh('🗺', 'bieu-tuong')}<b>Bản đồ</b></a>
        <a class="the" href="#/vuon">${hinh('🌳', 'bieu-tuong')}<b>Khu vườn</b></a>
        <a class="the" href="#/nhan-dan">${hinh('🏅', 'bieu-tuong')}<b>Nhãn dán</b></a>
      </div>
      ${thanhMuc(tienDo)}
      ${goiY ? `<section class="the goi-y"><p>${goiY > lop0 ? 'Con làm tốt quá!' : 'Mấy buổi này hơi khó với con.'} Thử mức <b>${TEN_MUC[goiY - 1]}</b> nhé?</p><button type="button" class="nut chinh" id="doi-muc">Đổi mức</button></section>` : ''}
      ${tienDo.nhatKy.length ? '' : '<p><a class="nut rong" href="#/hoc/do">Chưa biết chọn mức nào? Làm thử 10 câu</a></p>'}
      <section class="hom-nay">
        ${hinh(daHoc ? '🎉' : '🎯', 'bieu-tuong')}
        <div><b>${hetLuot(tienDo, homNay) ? 'Hôm nay học đủ rồi, nghỉ thôi!' : daHoc ? `Hôm nay đã xong ${daHoc} buổi` : 'Mục tiêu hôm nay: 1 buổi 10 câu'}</b>
        <small>Thêm ${MOI_CAY - tinhVuon(tienDo.soPhien).tiep} buổi nữa là vườn có cây mới.</small></div>
      </section>
      <p class="hang"><button type="button" class="nut nho" id="chi-dan">${ICON.huongDan} Chỉ cho con cách dùng</button><a class="nut nho" href="#/bat-dau">Trang giới thiệu</a></p>
      <p class="mo"><a href="#/nguon">Nguồn và giấy phép</a></p>
    </div>`;
  ganMuc(app, () => trangChu(app));
  const doiMuc = goc.querySelector('#doi-muc');
  if (doiMuc) doiMuc.onclick = () => { tienDo.muc = goiY; app.luu(); trangChu(app); };
  const chiDan = () => huongDan(BUOC, () => { tienDo.daHuongDan = true; app.luu(); });
  goc.querySelector('#chi-dan').onclick = chiDan;
  // Lần đầu vào trang nhà thì tự chỉ dẫn.
  if (!tienDo.daHuongDan) { tienDo.daHuongDan = true; app.luu(); setTimeout(() => { if (!location.hash || location.hash === '#/') chiDan(); }, 400); }
}
