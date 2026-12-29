// Khoá phần Bố mẹ bằng mã 4 số (lưu trên máy này). Chỉ để ngăn trẻ nghịch, không phải bảo mật.
import { ICON } from './icons.js';

const KHOA = 'on-bai-khoa';
export const coMa = () => /^\d{4}$/.test(localStorage.getItem(KHOA) || '');

export function trangKhoa(app, xong) {
  let buoc = coMa() ? 'mo' : 'dat', so = '', maMoi = '', bai = null;
  const TIEU_DE = { mo: 'Nhập mã của bố mẹ', dat: 'Bố mẹ đặt mã 4 số', lai: 'Nhập lại mã vừa đặt', quen: 'Quên mã: tính để đặt lại' };
  app.goc.innerHTML = `
    <div class="ux khoa">
      <h1></h1>
      <p class="mo" role="status"></p>
      <p class="khoa-so" aria-live="polite"></p>
      <div class="khoa-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-n="${n}">${n}</button>`).join('')}
        <button type="button" data-xoa aria-label="Xoá">${ICON.xoa}</button><button type="button" data-n="0">0</button><button type="button" data-ok>OK</button></div>
      <p class="hang"><a class="nut nho" href="#/">Về trang của con</a><button type="button" class="nut nho" data-quen>Quên mã</button></p>
    </div>`;
  const goc = app.goc.querySelector('.khoa');
  const [h, bao, man] = ['h1', '[role="status"]', '.khoa-so'].map(s => goc.querySelector(s));

  function ve(loi = '') {
    h.textContent = TIEU_DE[buoc];
    bao.textContent = loi || (buoc === 'quen' ? `${bai[0]} × ${bai[1]} = ?` : buoc === 'dat' ? 'Để con không tự đổi lớp hay xoá hồ sơ.' : '');
    if (buoc === 'quen') man.textContent = so || '?';
    else man.innerHTML = [0, 1, 2, 3].map(k => `<i class="${k < so.length ? 'day' : ''}"></i>`).join('');
    goc.querySelector('[data-ok]').hidden = buoc !== 'quen';
    goc.querySelector('[data-quen]').hidden = buoc !== 'mo';
  }

  function duBonSo() {
    const nhap = so;
    so = '';
    if (buoc === 'dat') { maMoi = nhap; buoc = 'lai'; return ve(); }
    if (buoc === 'lai') {
      if (nhap !== maMoi) { buoc = 'dat'; return ve('Hai lần chưa giống nhau, đặt lại nhé.'); }
      localStorage.setItem(KHOA, nhap);
      return xong();
    }
    if (nhap === localStorage.getItem(KHOA)) return xong();
    ve('Chưa đúng mã.');
  }

  goc.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => {
    if (so.length >= (buoc === 'quen' ? 5 : 4)) return;
    so += b.dataset.n;
    if (buoc !== 'quen' && so.length === 4) duBonSo(); else ve();
  }));
  goc.querySelector('[data-xoa]').onclick = () => { so = so.slice(0, -1); ve(); };
  goc.querySelector('[data-quen]').onclick = () => {
    const ngau = () => 23 + Math.floor(Math.random() * 66);
    bai = [ngau(), ngau()]; buoc = 'quen'; so = ''; ve();
  };
  goc.querySelector('[data-ok]').onclick = () => {
    const dung = Number(so) === bai[0] * bai[1];
    so = '';
    if (dung) { localStorage.removeItem(KHOA); buoc = 'dat'; ve(); } else ve(`Chưa đúng. ${bai[0]} × ${bai[1]} = ?`);
  };
  ve();
}
