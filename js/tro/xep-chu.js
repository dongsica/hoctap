// Trò Xếp chữ: xếp chữ cái thành từ tiếng Anh hoặc xếp tiếng thành câu tiếng Việt.
import { bao, LOI } from '../ui/bao.js';
import { dauTrang, tronMang, tuVung, thuongSao, themMuc } from './chung.js';
import { thongSo, mucCua } from '../muc.js';
import { esc } from '../ui/dom.js';
import { hinh } from '../ui/hinh.js';
import { ICON } from '../ui/icons.js';
import { docTiengAnh } from '../sound.js';

// Tách chữ (hoặc mảng tiếng) rồi xáo, luôn khác thứ tự gốc nếu có thể. Không sửa đầu vào.
export function tachChu(tu, ngauNhien = Math.random) {
  const goc = [...tu];
  const anToan = () => Math.min(0.999999, Math.max(0, Number(ngauNhien()) || 0));
  const chu = tronMang(goc, anToan);
  if (chu.length < 2 || chu.every(c => c === goc[0]) || chu.some((c, i) => c !== goc[i])) return chu;
  return [...goc.slice(1), goc[0]];
}

// Từ tiếng Anh một tiếng, 3–8 chữ cái; thiếu 5 từ thì lấy thêm từ lớp thấp hơn.
export function layTu(dsDang, lop, toiDaChu = 8) {
  const ket = [], daCo = new Set();
  const them = (l, toiDa = Infinity) => {
    for (const t of tuVung(dsDang || [], l)) {
      const en = String(t.en || '').trim(), khoa = en.toLowerCase();
      if (!/^[a-z]{3,8}$/.test(khoa) || khoa.length > toiDaChu || daCo.has(khoa)) continue;
      daCo.add(khoa);
      ket.push({ ...t, en });
      if (ket.length >= toiDa) break;
    }
  };
  them(Number(lop));
  for (let l = Number(lop) - 1; l >= 1 && ket.length < 5; l--) them(l, 5);
  return ket;
}

// 25 câu tiếng Việt tự soạn, CHƯA ĐƯỢC NGƯỜI DUYỆT. Mỗi lớp 5 câu, các tiếng trong câu không trùng nhau.
const CAU_VIET = [
  { lop: 1, cau: 'Bé Lan đang hát.' }, { lop: 1, cau: 'Chú chó đang chạy.' },
  { lop: 1, cau: 'Mẹ đang nấu cơm.' }, { lop: 1, cau: 'Trời đang mưa to.' }, { lop: 1, cau: 'Bà cho bé quả na.' },
  { lop: 2, cau: 'Bạn Nam đang vẽ tranh.' }, { lop: 2, cau: 'Thầy Hùng đang giảng bài.' },
  { lop: 2, cau: 'Đàn cá đang bơi lội.' }, { lop: 2, cau: 'Gió thu thổi rất mát.' }, { lop: 2, cau: 'Em tưới cây giúp mẹ.' },
  { lop: 3, cau: 'Chúng em đang tập thể dục.' }, { lop: 3, cau: 'Bác nông dân đang gặt lúa.' },
  { lop: 3, cau: 'Mặt trời đang nhô lên.' }, { lop: 3, cau: 'Học sinh đang làm bài kiểm tra.' }, { lop: 3, cau: 'Đàn chim bay về tổ ấm.' },
  { lop: 4, cau: 'Thư viện trường em có nhiều sách hay.' }, { lop: 4, cau: 'Lan đang chăm sóc vườn hoa.' },
  { lop: 4, cau: 'Chú bộ đội đang đứng gác.' }, { lop: 4, cau: 'Bà đang kể chuyện cổ tích.' }, { lop: 4, cau: 'Những bông lúa uốn cong trĩu hạt.' },
  { lop: 5, cau: 'Các bạn đang chuẩn bị bài thi.' }, { lop: 5, cau: 'Vườn nhà em có nhiều cây ăn quả.' },
  { lop: 5, cau: 'Học sinh lớp em đang tập làm văn.' }, { lop: 5, cau: 'Cả lớp đang bảo vệ môi trường.' }, { lop: 5, cau: 'Đọc sách giúp chúng ta mở rộng hiểu biết.' }
];

// Mỗi ván chỉ dùng câu của đúng lớp đang học, không mượn lớp khác.
export function cauTheoLop(lop, ngauNhien = Math.random) {
  const cua = CAU_VIET.filter(c => c.lop === Number(lop));
  return tronMang(cua.length ? cua : CAU_VIET, ngauNhien).slice(0, 5);
}

export function trang(app, chonKieu) {
  const co = ['en', 'vi'].includes(chonKieu) ? chonKieu : null;
  const ten = { en: 'Xếp từ tiếng Anh', vi: 'Xếp câu' }[co] || 'Xếp chữ';
  app.goc.innerHTML = `<div class="ux tro tro-xep-chu">${dauTrang(ten)}<div class="tro-xep-chu-than"></div></div>`;
  const root = app.goc.querySelector('.tro-xep-chu'), noi = root.querySelector('.tro-xep-chu-than');
  const muc = mucCua(app.tienDo), cap = thongSo(app.tienDo.lop, muc);
  const tuCuaLop = () => layTu(app.dsDang, app.tienDo.lop, cap.soChu);
  // Mức dễ lấy những câu ngắn nhất.
  const cauCuaLop = () => {
    const c = cauTheoLop(app.tienDo.lop);
    return (muc === 1 ? [...c].sort((a, b) => a.cau.split(' ').length - b.cau.split(' ').length) : c).slice(0, cap.soCauXep);
  };
  let kieu = null, ds = [], i = 0, kho = [], chon = [], dapAn = '';
  let xongCau = false, xongVan = false, sai = false, khoa = false, bao = '', henRung = 0, daThuong = false;

  function napCau() {
    const c = ds[i];
    dapAn = kieu === 'en' ? c.en : c.cau;
    kho = tachChu(kieu === 'en' ? [...dapAn] : dapAn.split(/\s+/)).map((chu, id) => ({ id, chu }));
    chon = []; xongCau = false; sai = false; khoa = false; bao = '';
  }

  function doiKieu() {
    clearTimeout(henRung); henRung = 0; window.speechSynthesis?.cancel();
    kieu = null; ds = []; xongVan = xongCau = sai = khoa = false; bao = '';
    ve('.tro-xep-chu-muc:not([disabled])');
  }

  function batDau(kieuMoi) {
    clearTimeout(henRung); henRung = 0; window.speechSynthesis?.cancel();
    kieu = kieuMoi;
    const nguon = kieu === 'en' ? tuCuaLop() : cauCuaLop();
    ds = tronMang(nguon).slice(0, cap.soCauXep); i = 0; xongVan = false; daThuong = false;
    if (!ds.length) { kieu = null; doiKieu(); return; }
    napCau(); ve('.tro-xep-chu-hoi');
  }

  function kiemTra() {
    const thu = chon.map(id => kho[id].chu).join(kieu === 'en' ? '' : ' ');
    if (thu === dapAn) {
      xongCau = true; sai = false; bao = '';
      bao(app, true, { doc: kieu === 'en' ? '' : LOI.dung });
      if (kieu === 'en' && !app.tienDo.tatTieng) docTiengAnh(dapAn);
      ve('[data-viec="tiep"]'); return;
    }
    khoa = true; sai = true; bao = 'Chưa đúng rồi. Con xếp lại nhé!';
    bao(app, false);
    ve();
    // Rung nhẹ rồi trả chữ về chỗ cũ để con xếp lại; rời trang thì thôi.
    const hen = setTimeout(() => {
      if (!root.isConnected || hen !== henRung) return;
      henRung = 0; chon = []; sai = false; khoa = false;
      ve('.tro-xep-chu-kho button');
    }, 420);
    henRung = hen;
  }

  function datChu(id) {
    if (xongCau || chon.includes(id)) return;
    chon.push(id);
    if (chon.length === kho.length) return kiemTra();
    ve(`[data-bo="${chon.length - 1}"]`);
  }

  function boChu(vt) {
    if (xongCau || vt < 0 || vt >= chon.length) return;
    const id = chon.splice(vt, 1)[0];
    ve(`[data-lay="${id}"]`);
  }

  function tiep() {
    if (!xongCau) return;
    if (i + 1 < ds.length) { i++; napCau(); return ve('.tro-xep-chu-hoi'); }
    xongVan = true;
    if (!daThuong) { daThuong = true; thuongSao(app, 2); }
    ve('.tro-xep-chu-xong h2');
  }

  function ve(focusSel = '') {
    if (!kieu) {
      const tu = tuCuaLop(), cau = cauCuaLop();
      noi.innerHTML = `
        <section class="tro-xep-chu-chon">
          <p class="tro-xep-chu-mo-dau">Chọn cách chơi con muốn. Mỗi ván ${cap.soCauXep} câu, sai thì xếp lại thoải mái nhé!</p>
          <div class="tro-xep-chu-ds-muc">
            <button type="button" class="the tro-xep-chu-muc tro-xep-chu-muc-anh" data-kieu="en" ${tu.length ? '' : 'disabled'}><span class="tro-xep-chu-minh" aria-hidden="true"><i>C</i><i>A</i><i>T</i></span><span class="tro-xep-chu-muc-chu"><strong>Xếp từ tiếng Anh</strong><span>${tu.length ? `Nhìn hình và nghĩa, xếp ${Math.min(cap.soCauXep, tu.length)} từ trong ván.` : 'Lớp này chưa có từ tiếng Anh phù hợp.'}</span><em>Lớp ${esc(app.tienDo.lop)} · Từ 3–${cap.soChu} chữ cái</em></span></button>
            <button type="button" class="the tro-xep-chu-muc tro-xep-chu-muc-viet" data-kieu="vi" ${cau.length ? '' : 'disabled'}><span class="tro-xep-chu-minh tro-xep-chu-minh-cau" aria-hidden="true"><i>Học</i><i>vui</i></span><span class="tro-xep-chu-muc-chu"><strong>Xếp câu tiếng Việt <span class="tro-xep-chu-chua">Chưa kiểm tra</span></strong><span>${cau.length ? `Xếp các tiếng thành ${Math.min(cap.soCauXep, cau.length)} câu ngắn.` : 'Lớp này chưa có câu để xếp.'}</span><em>Lớp ${esc(app.tienDo.lop)} · Mỗi câu một cách xếp</em></span></button>
          </div>
        </section>`;
    } else if (xongVan) {
      noi.innerHTML = `
        <section class="the tro-xep-chu-xong">
          ${hinh('🎉', 'tro-xep-chu-mung')}
          <h2 tabindex="-1">Giỏi quá! Con đã xếp xong ${ds.length} ${kieu === 'en' ? 'từ' : 'câu'}.</h2>
          <p>Con được thưởng thêm 2 sao.</p>
          ${kieu === 'vi' ? '<p class="tro-xep-chu-xong-chua"><span class="tro-xep-chu-chua">Chưa kiểm tra</span></p>' : ''}
          <div class="tro-xep-chu-nut-xong">
            <button type="button" class="nut chinh" data-viec="lai">${ICON.lamLai} Chơi ván mới</button>
            ${co ? '' : `<button type="button" class="nut" data-viec="doi">${ICON.troChoi} Chọn kiểu khác</button>`}
          </div>
        </section>`;
    } else {
      const laAnh = kieu === 'en', c = ds[i], daXong = i + (xongCau ? 1 : 0), lop = laAnh ? '' : ' rong';
      const hoi = laAnh
        ? `<div class="tro-xep-chu-goi">${c.hinh ? `<span class="tro-xep-chu-anh">${hinh(c.hinh, 'tro-xep-chu-hinh')}</span>` : ''}<div class="tro-xep-chu-nghia"><h2 class="tro-xep-chu-hoi" tabindex="-1">Xếp các chữ cái thành từ tiếng Anh.</h2>${c.vi ? `<p class="tro-xep-chu-nghia-chu"><span>Nghĩa:</span> <strong>${esc(c.vi)}</strong></p>` : ''}<p class="tro-xep-chu-mo">Từ có ${dapAn.length} chữ cái${muc === 1 ? `, bắt đầu bằng “${esc(dapAn[0])}”` : ''}. Bấm chữ để đưa lên, bấm lại để gỡ.</p></div></div>`
        : `<div class="tro-xep-chu-goi"><h2 class="tro-xep-chu-hoi" tabindex="-1">Xếp các tiếng thành câu tiếng Việt.</h2><p class="tro-xep-chu-mo">Câu có ${kho.length} tiếng. Bấm tiếng để đưa lên, bấm lại để gỡ.</p></div>`;
      const oXep = kho.map((_, vt) => {
        const id = chon[vt];
        if (id === undefined) return '<span class="tro-xep-chu-o trong" aria-hidden="true"></span>';
        return `<button type="button" class="tro-xep-chu-o co" data-bo="${vt}" aria-label="Gỡ ${laAnh ? 'chữ' : 'tiếng'} ${esc(kho[id].chu)}" ${khoa || xongCau ? 'disabled' : ''}>${esc(kho[id].chu)}</button>`;
      }).join('');
      const oKho = kho.map(o => chon.includes(o.id)
        ? `<span class="tro-xep-chu-chu da-lay" aria-hidden="true">${esc(o.chu)}</span>`
        : `<button type="button" class="tro-xep-chu-chu" data-lay="${o.id}" aria-label="${laAnh ? 'Chữ' : 'Tiếng'} ${esc(o.chu)}" ${khoa || xongCau ? 'disabled' : ''}>${esc(o.chu)}</button>`).join('');
      const khen = ['Đúng rồi! Con giỏi quá!', 'Chính xác! Tuyệt vời!', 'Hay quá! Con xếp đúng rồi!'];
      const cuoi = xongCau
        ? `<p class="tro-xep-chu-khen" role="status"><strong>${khen[i % khen.length]}</strong>${laAnh && c.vi ? ` Từ <b>${esc(dapAn)}</b> nghĩa là ${esc(c.vi)}.` : ''}</p><button type="button" class="nut chinh tro-xep-chu-tiep" data-viec="tiep">${i + 1 < ds.length ? 'Câu tiếp' : 'Xem kết quả'} ${ICON.tiep}</button>`
        : `<p class="tro-xep-chu-bao${sai ? ' sai' : ''}" role="status">${esc(bao)}</p>`;
      noi.innerHTML = `
        <div class="tro-xep-chu-tien">
          ${co ? '' : `<button type="button" class="nut tro-xep-chu-doi" data-viec="doi">${ICON.trai}<span>Đổi kiểu</span></button>`}
          <div class="tro-xep-chu-vach" role="progressbar" aria-label="Tiến độ ván chơi" aria-valuemin="0" aria-valuemax="${ds.length}" aria-valuenow="${daXong}" aria-valuetext="Đã xong ${daXong} trên ${ds.length} câu"><i style="width:${Math.round((daXong / ds.length) * 100)}%"></i></div>
          <span class="tro-xep-chu-dem">Câu ${i + 1}/${ds.length}</span>
        </div>
        <section class="the tro-xep-chu-cau ${laAnh ? 'tro-xep-chu-cau-anh' : 'tro-xep-chu-cau-viet'}${xongCau ? ' dung' : sai ? ' sai' : ''}">
          <div class="tro-xep-chu-dau-cau"><span class="tro-xep-chu-loai">${laAnh ? 'Từ tiếng Anh' : 'Câu tiếng Việt'}</span>${laAnh ? '' : '<span class="tro-xep-chu-chua">Chưa kiểm tra</span>'}</div>
          ${hoi}
          <div class="tro-xep-chu-xep${lop}${xongCau ? ' dung' : sai ? ' sai rung' : ''}" role="group" aria-label="Chỗ xếp ${laAnh ? 'các chữ cái' : 'các tiếng'}">${oXep}</div>
          <div class="tro-xep-chu-kho${lop}" role="group" aria-label="Các ${laAnh ? 'chữ cái' : 'tiếng'} để xếp">${oKho}</div>
          <div class="tro-xep-chu-ck">${cuoi}</div>
        </section>`;
    }
    if (focusSel) noi.querySelector(focusSel)?.focus({ preventScroll: true });
  }

  root.addEventListener('click', e => {
    const nut = e.target instanceof Element ? e.target.closest('button') : null;
    if (!nut || !root.contains(nut) || nut.disabled) return;
    if (nut.dataset.kieu) batDau(nut.dataset.kieu);
    else if (nut.dataset.lay !== undefined) datChu(Number(nut.dataset.lay));
    else if (nut.dataset.bo !== undefined) boChu(Number(nut.dataset.bo));
    else if (nut.dataset.viec === 'tiep') tiep();
    else if (nut.dataset.viec === 'doi') doiKieu();
    else if (nut.dataset.viec === 'lai') batDau(kieu);
  });
  themMuc(app, () => trang(app, co));
  if (co) batDau(co); else ve();
}
