import { doc, ghi, chonBe, themBe, xoaBe, dsBe, theBe } from './storage.js';
import { trangChao } from './ui/chao.js';
import { trangQua } from './ui/qua.js';
import { coMa } from './ui/khoa.js';
import { TEP_DU_LIEU, gop } from './data.js';
import { dungKhung } from './ui/shell.js';
import { trangChu } from './ui/home.js';
import { trangHoc } from './ui/quiz.js';
import { trangNhanDan } from './ui/stickers.js';
import { trangPhuHuynh } from './ui/parent.js';
import { trangNguon } from './ui/sources.js';
import { trangBatDau } from './ui/start.js';
import { trangBanDo } from './ui/ban-do.js';
import { trangVuon } from './ui/vuon.js';
import { trangTroChoi, TRO } from './ui/tro-choi.js';
import { trangHoSo } from './ui/ho-so.js';
import { trangKhoa } from './ui/khoa.js';
import { trangMon } from './ui/mon.js';
import { trangDoc } from './ui/tap-doc.js';
import { dongHuongDan, thongBao } from './ui/lucian2.js';
import { theoDoiHinh } from './ui/hinh.js';

const goc = document.getElementById('app');
const TRANG = { '': trangChu, 'ho-so': trangHoSo, doc: trangDoc, 'bat-dau': trangBatDau, mon: trangMon, chao: trangChao, qua: trangQua, hoc: trangHoc, 'nhan-dan': trangNhanDan, 'phu-huynh': trangPhuHuynh, nguon: trangNguon, 'ban-do': trangBanDo, vuon: trangVuon, 'tro-choi': trangTroChoi, tro: trangTro };

// Mỗi trò chơi là một module riêng trong js/tro/, chỉ tải khi mở.
async function trangTro(app, ten, kieu) {
  const hash = location.hash;
  // Trò của lớp khác thì không mở được, kể cả gõ thẳng địa chỉ.
  if (!TRO.some(t => t.id === ten && (!t.lop || t.lop.includes(app.tienDo.lop)))) { location.hash = '#/'; return; }
  app.goc.innerHTML = '';
  const m = await import(`./tro/${ten}.js`);
  if (location.hash === hash) m.trang(app, kieu);
}

let dsDang, chonMenu;
const app = {
  goc,
  tienDo: doc(),
  get dsDang() { return dsDang; },
  luu() {
    if (!ghi(app.tienDo)) thongBao('Không lưu được: máy đầy hoặc đang ẩn danh');
  },
  // Đổi hồ sơ: nạp lại tiến độ của bé được chọn rồi về trang nhà.
  doiBe(viec, id) {
    ({ chon: chonBe, them: themBe, xoa: xoaBe })[viec](id);
    app.tienDo = doc();
    if (location.hash === '#/' || !location.hash) app.ve(); else location.hash = '#/';
  },
  nen() {
    document.documentElement.dataset.theme = app.tienDo.toi ? 'dark' : 'light';
  },
  ve() {
    const [trang, thamSo, kieu] = location.hash.slice(2).split('/');
    window.speechSynthesis?.cancel();
    dongHuongDan();
    // Chưa có bé nào thì chào mừng; hồ sơ đang trống thì tạo bé.
    const coBe = dsBe().ds.some(id => theBe(id).xong);
    if (!coBe && !['chao', 'nguon', 'bat-dau'].includes(trang)) { location.hash = '#/chao'; return; }
    if (coBe && !app.tienDo.daBatDau && !['chao', 'ho-so', 'nguon', 'bat-dau', 'phu-huynh'].includes(trang)) { location.hash = '#/chao/them'; return; }
    app.nen();
    // Tầng lớp để giao diện đổi theo tuổi.
    document.body.dataset.lop = app.tienDo.lop;
    document.body.classList.toggle('dang-hoc', ['hoc', 'ho-so', 'chao'].includes(trang) || !app.tienDo.daBatDau);
    document.body.classList.toggle('onboarding', trang === 'chao');
    document.body.classList.toggle('chon-be', trang === 'ho-so');
    chonMenu();
    // Phần của bố mẹ (kể cả cài đặt lại hồ sơ và in phiếu) phải qua mã; ra ngoài là khoá lại.
    const canKhoa = trang === 'phu-huynh' || (trang === 'tro' && thamSo === 'in-phieu') || (trang === 'bat-dau' && app.tienDo.daBatDau) || (trang === 'chao' && thamSo === 'them' && coMa());
    if (!canKhoa) app.moKhoa = false;
    if (canKhoa && !app.moKhoa) trangKhoa(app, () => { app.moKhoa = true; app.ve(); });
    else (TRANG[trang] || trangChu)(app, thamSo, kieu);
    window.scrollTo(0, 0);
    // Hiện dần khi đổi trang.
    goc.classList.remove('vao');
    void goc.offsetWidth;
    goc.classList.add('vao');
  }
};

// Màn chờ mờ dần rồi bỏ.
function anCho() {
  const cho = document.getElementById('cho');
  if (!cho) return;
  cho.classList.add('tat');
  setTimeout(() => cho.remove(), 400);
}

async function khoiDong() {
  theoDoiHinh();
  // Tải sẵn chữ tập viết để mất mạng vẫn tô được.
  document.fonts?.load('40px "Playwrite VN"', 'aăâđêôơư').catch(() => {});
  app.nen();
  try {
    const ds = await Promise.all(TEP_DU_LIEU.map(async t => {
      const tl = await fetch(t);
      if (!tl.ok) throw new Error(tl.status);
      return tl.json();
    }));
    dsDang = gop(ds);
    chonMenu = dungKhung(goc.parentNode);
    window.addEventListener('hashchange', app.ve);
    // Mở app là chọn bé trước.
    if (['', '#', '#/'].includes(location.hash)) history.replaceState(null, '', '#/ho-so');
    app.ve();
    anCho();
  } catch {
    anCho();
    goc.innerHTML = '<p>Không tải được câu hỏi. Hãy kết nối mạng rồi mở lại.</p>';
  }
}

khoiDong();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
