// Phần dùng chung cho các trò chơi và công cụ học.
import { esc } from '../ui/dom.js';
import { ICON } from '../ui/icons.js';
import { TEN_MUC, mucCua } from '../muc.js';

// Đầu trang: nút quay lại và tên trang.
// Nút quay lại đưa về đúng trang môn vừa mở.
let veMon = '#/';
export const datVe = v => (veMon = v);
export const monDangXem = () => veMon.split('/')[2] || '';
export const dauTrang = (ten, ve = veMon) =>
  `<header class="tro-dau"><a class="nut nho" href="${ve}">${ICON.lui} Quay lại</a><h1>${esc(ten)}</h1></header>`;

export function tronMang(ds, ngauNhien = Math.random) {
  const a = [...ds];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(ngauNhien() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Từ vựng tiếng Anh của một lớp: [{ en, vi, hinh }]. hinh là emoji, có thể rỗng.
export function tuVung(dsDang, lop) {
  const kho = new Map();
  const them = (en, vi, hinh) => {
    const cu = kho.get(en) || { en, vi: '', hinh: '' };
    kho.set(en, { en, vi: cu.vi || vi, hinh: cu.hinh || hinh });
  };
  for (const d of dsDang) {
    if (d.mon !== 'tiengAnh' || d.lop !== lop || !d.cau || !/từ vựng/i.test(d.ten)) continue;
    for (const c of d.cau) {
      const dung = c.luaChon?.[c.dapAn];
      if (!dung) continue;
      const trongNgoac = s => s?.match(/“([^”]+)”/)?.[1] || '';
      if (c.emoji && /^[a-z][a-z' -]*$/i.test(dung)) {
        them(dung, c.giaiThich?.match(/^(.+?) là “/)?.[1].toLowerCase() || '', c.emoji);
      } else if (/trong tiếng Anh/.test(c.cauHoi) && /^[a-z]/i.test(dung)) {
        them(dung, trongNgoac(c.cauHoi), '');
      } else if (c.noi && /nghĩa là/.test(c.giaiThich || '')) {
        them(c.noi, dung, '');
      } else if (c.noi && /\p{Extended_Pictographic}/u.test(dung)) {
        them(c.noi, c.giaiThich?.match(/là (.+?)\.$/)?.[1] || '', dung);
      }
    }
  }
  return [...kho.values()];
}

// Thanh chọn mức, dùng ở trang nhà và trong trò chơi.
export const thanhMuc = tienDo => `<div class="chon-muc" role="group" aria-label="Chọn mức độ"><span>Lớp ${Number(tienDo.lop)} · Mức</span>${TEN_MUC.map((t, i) =>
  `<button type="button" class="muc-${i + 1}" data-muc="${i + 1}" aria-pressed="${mucCua(tienDo) === i + 1}">${t}</button>`).join('')}</div>`;

export function ganMuc(app, veLai) {
  app.goc.querySelectorAll('[data-muc]').forEach(b => (b.onclick = () => {
    const muc = Number(b.dataset.muc);
    if (muc === mucCua(app.tienDo)) return;
    app.tienDo.muc = muc;
    app.luu();
    veLai();
    app.goc.querySelector(`[data-muc="${muc}"]`)?.focus({ preventScroll: true });
  }));
}

// Chèn thanh mức ngay dưới đầu trang của trò chơi.
export function themMuc(app, veLai) {
  app.goc.querySelector('.tro-dau')?.insertAdjacentHTML('afterend', thanhMuc(app.tienDo));
  ganMuc(app, veLai);
}

// Thưởng sao sau một lượt chơi.
export function thuongSao(app, so) {
  app.tienDo.sao += so;
  app.luu();
}
