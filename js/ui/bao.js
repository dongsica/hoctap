// Báo đúng hay sai cho bé: chữ to nổi giữa màn hình, tiếng chuông và giọng nói (nếu máy có giọng Việt).
import { chuong, docTiengViet } from '../sound.js';

export const LOI = { dung: 'Đúng rồi, giỏi quá!', sai: 'Chưa đúng, con thử lại nhé!' };
let hen;

// chu: chữ hiện ra; doc: câu đọc lên (rỗng thì không đọc); an: true thì chỉ có tiếng, không hiện bảng nổi.
export function bao(app, dung, { chu = dung ? LOI.dung : LOI.sai, doc = chu, an = false } = {}) {
  if (!app.tienDo.tatTieng) {
    chuong(dung);
    if (doc) docTiengViet(doc);
  }
  if (an) return;
  let o = document.getElementById('bao-kq');
  if (!o) {
    o = document.body.appendChild(document.createElement('div'));
    o.id = 'bao-kq';
    o.setAttribute('role', 'status');
  }
  clearTimeout(hen);
  o.className = '';
  o.textContent = `${dung ? '✔' : '✖'} ${chu}`;
  void o.offsetWidth;
  o.className = dung ? 'hien dung' : 'hien sai';
  hen = setTimeout(() => (o.className = ''), 1800);
}
