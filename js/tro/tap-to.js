// Công cụ Tập tô: bé tô theo chữ mẫu trên bảng kẻ ô li.
import { dauTrang, themMuc } from './chung.js';
import { mucCua } from '../muc.js';
import { ICON } from '../ui/icons.js';

const CHU_SO = '0 1 2 3 4 5 6 7 8 9'.split(' ');
const CHU_THUONG = 'a ă â b c d đ e ê g h i k l m n o ô ơ p q r s t u ư v x y'.split(' ');
const CHU_HOA = 'A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y'.split(' ');
const CAC_BO = {
  so: CHU_SO, 'chu-so': CHU_SO, 'so-0-9': CHU_SO,
  thuong: CHU_THUONG, 'chu-thuong': CHU_THUONG,
  hoa: CHU_HOA, 'chu-hoa': CHU_HOA
};

// Danh sách chữ của một bộ: 'so' (0–9), 'thuong' (29 chữ thường), 'hoa' (29 chữ hoa).
export function dsChu(bo = 'so') {
  const ds = CAC_BO[String(bo ?? '').trim().toLowerCase()];
  return ds ? [...ds] : [];
}

const BO_CHON = [['so', 'Chữ số'], ['thuong', 'Chữ thường'], ['hoa', 'Chữ hoa']];
// Playwrite VN: chữ viết tay theo kiểu tập viết tiểu học Việt Nam (OFL 1.1).
const FONT = '"Playwrite VN", cursive';
const LOI_NHAC = 'Bé tô đè lên chữ mẫu bằng ngón tay hoặc chuột nhé.';
const gium = x => Math.min(1, Math.max(0, x));

export function trang(app, chonKieu) {
  const laSo = chonKieu === 'so';
  const cacBo = BO_CHON.filter(([ma]) => (ma === 'so') === laSo);
  // Mức càng khó chữ mẫu càng mờ.
  const doDam = [0.36, 0.2, 0.09][mucCua(app.tienDo) - 1];
  app.goc.innerHTML = `<div class="ux tro tro-tap-to">
    ${dauTrang(laSo ? 'Tập viết số' : 'Tập viết chữ')}
    <section class="the tro-tap-to-hop" aria-label="Bảng tập tô">
      <div class="tro-tap-to-chon" role="group" aria-label="Chọn bộ chữ" ${cacBo.length < 2 ? 'hidden' : ''}>
        ${cacBo.map(([ma, ten]) => `<button type="button" class="nut" data-bo="${ma}" aria-pressed="${ma === cacBo[0][0]}">${ten}</button>`).join('')}
      </div>
      <p class="tro-tap-to-chu">Bé hãy tô chữ <strong class="tro-tap-to-mau">0</strong><span class="tro-tap-to-dem">1/10</span></p>
      <div class="tro-tap-to-khung">
        <canvas class="tro-tap-to-canvas" width="600" height="600" role="img" aria-label="Bảng tập tô chữ 0">Trình duyệt chưa hỗ trợ vẽ trên bảng.</canvas>
      </div>
      <div class="tro-tap-to-nut">
        <button type="button" class="nut" data-viec="truoc">${ICON.trai}<span>Trước</span></button>
        <button type="button" class="nut tro-tap-to-xoa" data-viec="xoa">${ICON.xoa}<span>Xoá nét</span></button>
        <button type="button" class="nut" data-viec="sau"><span>Sau</span>${ICON.phai}</button>
      </div>
      <p class="tro-tap-to-goiy" role="status">${LOI_NHAC}</p>
    </section>
  </div>`;
  const root = app.goc.querySelector('.tro-tap-to');
  const canvas = root.querySelector('.tro-tap-to-canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const oMau = root.querySelector('.tro-tap-to-mau');
  const oDem = root.querySelector('.tro-tap-to-dem');
  const oGoiy = root.querySelector('.tro-tap-to-goiy');
  const nutBo = [...root.querySelectorAll('[data-bo]')];
  let bo = cacBo[0][0], ds = dsChu(bo), viTri = 0, net = [], netDang = null, idNet = null;
  let rong = 0, dpr = 1;

  // Màu luôn đọc từ biến CSS để theo đúng giao diện sáng hoặc tối.
  function mauSac() {
    const s = getComputedStyle(root);
    const lay = ten => s.getPropertyValue(ten).trim();
    const ink = lay('--ux-ink') || 'CanvasText';
    return { ink, accent: lay('--ux-accent') || ink, line: lay('--ux-line-2') || 'GrayText', nen: lay('--ux-surface-2') || 'Canvas' };
  }

  function ve() {
    if (!rong) return;
    const m = mauSac(), S = rong, c = ctx, chu = ds[viTri];
    // Chữ thường cao 2 ô li; chữ cao, chữ hoa và dấu lấy thêm phía trên dòng kẻ đậm.
    const o = S / 10, dong = o * 7;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Nền và các đường kẻ ô li.
    c.fillStyle = m.nen;
    c.fillRect(0, 0, S, S);
    c.strokeStyle = m.line; c.lineWidth = Math.max(1, S * 0.0035); c.beginPath();
    for (let i = 1; i < 10; i++) {
      c.moveTo(i * o, 0); c.lineTo(i * o, S);
      c.moveTo(0, i * o); c.lineTo(S, i * o);
    }
    c.stroke();
    // Dòng kẻ đậm để đặt chân chữ.
    c.strokeStyle = m.ink; c.globalAlpha = 0.55; c.lineWidth = Math.max(1.5, S * 0.005);
    c.beginPath(); c.moveTo(0, dong); c.lineTo(S, dong); c.stroke();
    c.globalAlpha = 1;
    // Chữ mẫu mờ ở chính giữa.
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.font = `100px ${FONT}`;
    const caoO = c.measureText('o').actualBoundingBoxAscent || 50;
    c.font = `${100 * 2 * o / caoO}px ${FONT}`;
    c.save();
    c.globalAlpha = doDam;
    c.fillStyle = m.ink;
    c.fillText(chu, S / 2, dong);
    c.restore();
    // Nét bé vẽ: to, bo tròn hai đầu.
    if (!net.length) return;
    const netTo = Math.min(18, Math.max(8, S * 0.028));
    c.strokeStyle = m.accent; c.fillStyle = m.accent;
    c.lineWidth = netTo; c.lineCap = 'round'; c.lineJoin = 'round';
    for (const diem of net) {
      if (!diem.length) continue;
      if (diem.length === 1) {
        c.beginPath();
        c.arc(diem[0].x * S, diem[0].y * S, netTo / 2, 0, Math.PI * 2);
        c.fill();
        continue;
      }
      c.beginPath();
      c.moveTo(diem[0].x * S, diem[0].y * S);
      for (let i = 1; i < diem.length; i++) c.lineTo(diem[i].x * S, diem[i].y * S);
      c.stroke();
    }
  }

  function doiCo() {
    if (!root.isConnected) return;
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    rong = r.width;
    dpr = Math.max(1, window.devicePixelRatio || 1);
    const px = Math.max(1, Math.round(rong * dpr));
    canvas.width = px; canvas.height = px;
    ve();
  }

  function xoaNet() { net = []; netDang = null; idNet = null; }

  function capNhat(bao) {
    const chu = ds[viTri];
    for (const b of nutBo) b.setAttribute('aria-pressed', String(b.dataset.bo === bo));
    oMau.textContent = chu;
    oDem.textContent = `${viTri + 1}/${ds.length}`;
    canvas.setAttribute('aria-label', `Bảng tập tô chữ ${chu}. Dùng ngón tay hoặc chuột tô theo chữ mẫu.`);
    oGoiy.textContent = bao || LOI_NHAC;
    doiCo();
  }

  root.addEventListener('click', e => {
    const nut = e.target instanceof Element ? e.target.closest('button') : null;
    if (!nut || !root.contains(nut)) return;
    if (nut.dataset.bo) {
      if (nut.dataset.bo === bo) return;
      bo = nut.dataset.bo; ds = dsChu(bo); viTri = 0;
      xoaNet(); capNhat();
    } else if (nut.dataset.viec === 'truoc' || nut.dataset.viec === 'sau') {
      viTri = (viTri + (nut.dataset.viec === 'sau' ? 1 : -1) + ds.length) % ds.length;
      xoaNet(); capNhat();
    } else if (nut.dataset.viec === 'xoa') {
      xoaNet(); ve();
      oGoiy.textContent = 'Đã xoá nét. Bé tô lại nhé!';
    }
  });

  const diem = e => {
    const r = canvas.getBoundingClientRect();
    return { x: gium((e.clientX - r.left) / r.width), y: gium((e.clientY - r.top) / r.height) };
  };
  canvas.addEventListener('pointerdown', e => {
    if (netDang || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
    idNet = e.pointerId; netDang = [diem(e)]; net.push(netDang);
    try { canvas.setPointerCapture(idNet); } catch { /* trình duyệt cũ */ }
    ve();
  });
  canvas.addEventListener('pointermove', e => {
    if (!netDang || e.pointerId !== idNet) return;
    e.preventDefault();
    const dsDiem = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [];
    for (const p of (dsDiem.length ? dsDiem : [e])) netDang.push(diem(p));
    ve();
  });
  const xongNet = e => { if (netDang && e.pointerId === idNet) { netDang = null; idNet = null; } };
  for (const ten of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(ten, xongNet);
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  if ('ResizeObserver' in window) new ResizeObserver(doiCo).observe(canvas);
  const khiDoiCo = () => root.isConnected ? doiCo() : window.removeEventListener('resize', khiDoiCo);
  window.addEventListener('resize', khiDoiCo);
  const theoDoiMau = new MutationObserver(() => root.isConnected ? ve() : theoDoiMau.disconnect());
  theoDoiMau.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  themMuc(app, () => trang(app, chonKieu));
  capNhat();
  document.fonts?.load(`100px ${FONT}`, 'aăâđêôơư').then(ve, () => {});
}
