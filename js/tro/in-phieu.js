// Công cụ In phiếu bài tập cho bố mẹ: soạn đề 10, 20, 30 câu để in ra giấy.
import { dauTrang } from './chung.js';
import { esc } from '../ui/dom.js';
import { hinh } from '../ui/hinh.js';
import { ICON } from '../ui/icons.js';
import { veHinh } from '../figures.js';
import { taoPhien, MON } from '../session.js';

const CHU_CAI = 'ABCDEFGH';
const SO_CHON = [10, 20, 30];
const laySeed = () => Math.floor(Math.random() * 0x7fffffff);
const laChon = c => !c.xep && Array.isArray(c.luaChon) && c.luaChon.length > 0;
const chuCai = i => CHU_CAI[i] || String(i + 1);

function ngayHomNay() {
  const d = new Date(), p = x => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// Câu soạn sẵn phân biệt theo id; câu sinh tự động phân biệt theo nội dung để không trùng.
const khoaCau = c => (c.nganHang ? `b:${c.id}` : `s:${c.cauHoi}|${JSON.stringify(c.hinh ?? null)}`);

// Soạn phiếu đủ soCau câu cùng môn, cùng lớp, không trùng và không có câu phải nghe.
export function taoPhieu(dsDang, tienDo, mon, soCau, seed) {
  const can = Math.max(0, Math.floor(Number(soCau) || 0));
  if (!can || !Array.isArray(dsDang) || !mon) return [];
  const td = {
    lop: 2, hocKi: 2, ...(tienDo && typeof tienDo === 'object' ? tienDo : {}),
    onLai: Array.isArray(tienDo?.onLai) ? tienDo.onLai : [],
    cauTuThem: Array.isArray(tienDo?.cauTuThem) ? tienDo.cauTuThem : [],
    thongKe: tienDo?.thongKe && typeof tienDo.thongKe === 'object' ? tienDo.thongKe : {}
  };
  const goc = Number.isFinite(Number(seed)) ? Math.trunc(Number(seed)) : 1;
  const homNay = ngayHomNay();
  const ds = [], daCo = new Set();
  let lanMoi = 0;
  for (let lan = 0; ds.length < can && lan < 400 && lan - lanMoi < 120; lan++) {
    const truoc = ds.length;
    for (const c of taoPhien(dsDang, td, homNay, (goc + lan * 7919) >>> 0, mon)) {
      if (ds.length >= can) break;
      if (!c || Object.hasOwn(c, 'noi')) continue;
      const k = khoaCau(c);
      if (daCo.has(k)) continue;
      daCo.add(k);
      ds.push(c);
    }
    if (ds.length > truoc) lanMoi = lan;
  }
  return ds;
}

function traLoi(c) {
  if (!laChon(c)) return '<div class="tro-in-phieu-viet" aria-hidden="true"></div>';
  return `<div class="tro-in-phieu-luachon">${c.luaChon.map((o, i) =>
    `<span class="tro-in-phieu-lc"><b>${chuCai(i)}.</b> ${esc(o)}</span>`).join('')}</div>`;
}

function dapAn(c) {
  if (!laChon(c)) return esc(c.dapAn);
  const i = Number(c.dapAn), dung = Number.isInteger(i) ? c.luaChon[i] : undefined;
  return `${dung === undefined ? '' : `<b>${chuCai(i)}.</b> `}${esc(dung ?? '')}`;
}

function thanCau(c, i) {
  return `<li class="tro-in-phieu-cau">
    <div class="tro-in-phieu-cau-dau">
      <span class="tro-in-phieu-so">${i + 1}.</span>
      <div class="tro-in-phieu-noi-dung">
        ${c.bai ? `<p class="tro-in-phieu-bai">${esc(c.bai)}</p>` : ''}
        <p class="tro-in-phieu-hoi">${esc(c.cauHoi)}</p>
        ${c.emoji ? `<div class="tro-in-phieu-minh">${hinh(c.emoji, 'tro-in-phieu-anh')}</div>` : ''}
        ${c.hinh ? `<div class="tro-in-phieu-hinh">${veHinh(c.hinh)}</div>` : ''}
        ${traLoi(c)}
      </div>
    </div>
  </li>`;
}

function vePhieu(ds, mon, lop) {
  const tenMon = MON[mon] || mon;
  if (!ds.length) return '<div class="tro-in-phieu-giay"><p class="tro-in-phieu-rong">Chưa soạn được câu nào cho môn này.</p></div>';
  return `<article class="tro-in-phieu-giay" aria-label="Phiếu bài tập xem trước">
    <header class="tro-in-phieu-dau">
      <p class="tro-in-phieu-mon">${esc(tenMon)} · Lớp ${esc(lop)}</p>
      <h2 class="tro-in-phieu-tieu-de">Phiếu bài tập</h2>
      <div class="tro-in-phieu-oto">
        <p class="tro-in-phieu-ten"><span>Họ và tên:</span> <span class="tro-in-phieu-ke" aria-hidden="true"></span></p>
        <p class="tro-in-phieu-ngay"><span>Ngày:</span> <span class="tro-in-phieu-ke" aria-hidden="true"></span></p>
      </div>
    </header>
    <ol class="tro-in-phieu-cau-ds">${ds.map(thanCau).join('')}</ol>
    <section class="tro-in-phieu-dap" aria-label="Đáp án">
      <h2 class="tro-in-phieu-dap-td">Đáp án</h2>
      <p class="tro-in-phieu-dap-mon">${esc(tenMon)} · Lớp ${esc(lop)} · ${ds.length} câu</p>
      <ol class="tro-in-phieu-dap-ds">${ds.map((c, i) => `<li class="tro-in-phieu-da"><b>${i + 1}.</b> ${dapAn(c)}</li>`).join('')}</ol>
    </section>
  </article>`;
}

export function trang(app) {
  const lop = app.tienDo.lop;
  let mon = 'toan', soCau = 10, seed = laySeed();
  app.goc.innerHTML = `<div class="ux tro tro-in-phieu">
    ${dauTrang('In phiếu bài tập', '#/phu-huynh')}
    <section class="the tro-in-phieu-dk" aria-label="Chọn phiếu">
      <p class="tro-in-phieu-mo">Chọn môn và số câu, xem trước rồi bấm In. Phiếu bỏ các câu phải nghe.</p>
      <div class="tro-in-phieu-nhom" role="group" aria-labelledby="tro-in-phieu-nhan-mon">
        <span class="tro-in-phieu-nhan" id="tro-in-phieu-nhan-mon">Môn</span>
        <div class="tro-in-phieu-nuts">${Object.entries(MON).map(([ma, ten]) =>
          `<button type="button" class="nut tro-in-phieu-chon" data-mon="${ma}" aria-pressed="false">${esc(ten)}</button>`).join('')}</div>
      </div>
      <div class="tro-in-phieu-nhom" role="group" aria-labelledby="tro-in-phieu-nhan-so">
        <span class="tro-in-phieu-nhan" id="tro-in-phieu-nhan-so">Số câu</span>
        <div class="tro-in-phieu-nuts">${SO_CHON.map(so =>
          `<button type="button" class="nut tro-in-phieu-chon" data-so="${so}" aria-pressed="false">${so} câu</button>`).join('')}</div>
      </div>
      <div class="tro-in-phieu-nut">
        <button type="button" class="nut tro-in-phieu-khac" data-viec="khac">${ICON.lapLai}<span>Đề khác</span></button>
        <button type="button" class="nut chinh tro-in-phieu-in" data-viec="in">${ICON.inGiay}<span>In phiếu</span></button>
      </div>
      <p class="tro-in-phieu-bao" role="status" aria-live="polite"></p>
    </section>
    <div class="tro-in-phieu-xem"></div>
  </div>`;
  const root = app.goc.querySelector('.tro-in-phieu');
  const xem = root.querySelector('.tro-in-phieu-xem');
  const bao = root.querySelector('.tro-in-phieu-bao');
  const nutIn = root.querySelector('[data-viec="in"]');
  let ds = [];

  function capNhat() {
    ds = taoPhieu(app.dsDang, app.tienDo, mon, soCau, seed);
    xem.innerHTML = vePhieu(ds, mon, lop);
    for (const b of root.querySelectorAll('[data-mon]')) b.setAttribute('aria-pressed', String(b.dataset.mon === mon));
    for (const b of root.querySelectorAll('[data-so]')) b.setAttribute('aria-pressed', String(Number(b.dataset.so) === soCau));
    nutIn.disabled = !ds.length;
    bao.textContent = ds.length === soCau
      ? `Đã soạn đủ ${soCau} câu ${MON[mon]} lớp ${lop}.`
      : ds.length
        ? `Lớp ${lop} mới đủ ${ds.length}/${soCau} câu ${MON[mon]} không cần nghe.`
        : `Lớp ${lop} chưa có câu ${MON[mon]} nào không cần nghe.`;
  }

  function inPhieu() {
    if (!ds.length) return;
    document.body.classList.add('tro-in-phieu');
    try { window.print(); } finally { document.body.classList.remove('tro-in-phieu'); }
  }

  // In bằng Ctrl+P: tạm gắn class lên body để @media print chỉ chừa lại phiếu.
  function khiIn(e) {
    if (!root.isConnected) {
      window.removeEventListener('beforeprint', khiIn);
      window.removeEventListener('afterprint', khiIn);
      document.body.classList.remove('tro-in-phieu');
      return;
    }
    document.body.classList.toggle('tro-in-phieu', e.type === 'beforeprint');
  }
  window.addEventListener('beforeprint', khiIn);
  window.addEventListener('afterprint', khiIn);

  root.addEventListener('click', e => {
    const nut = e.target instanceof Element ? e.target.closest('[data-mon],[data-so],[data-viec]') : null;
    if (!nut || !root.contains(nut)) return;
    if (nut.dataset.mon) {
      if (nut.dataset.mon === mon || !MON[nut.dataset.mon]) return;
      mon = nut.dataset.mon; seed = laySeed(); capNhat();
    } else if (nut.dataset.so) {
      const so = Number(nut.dataset.so);
      if (so === soCau) return;
      soCau = so; seed = laySeed(); capNhat();
    } else if (nut.dataset.viec === 'khac') {
      let moi = laySeed();
      while (moi === seed) moi = laySeed();
      seed = moi; capNhat();
    } else if (nut.dataset.viec === 'in') {
      inPhieu();
    }
  });

  capNhat();
}
