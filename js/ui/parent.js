import { esc } from './dom.js';
import { veHinh } from '../figures.js';
import { taoCau, MON } from '../session.js';
import { kiemTraSaoLuu, dsBe, theBe, TOI_DA_BE } from '../storage.js';
import { ngay, congNgay } from '../srs.js';
import { tabs, thanhTab } from './lucian.js';
import { accordion, ganAccordion, oNhap, ganONhap, thongBao, xacNhan } from './lucian2.js';

// Công tắc: Lucian UX/UI Prompt #013 · tab: #416 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/
const congTac = (id, ten, bat) => `<div class="dong"><strong id="${id}-l">${ten}</strong><button type="button" class="u013-sw" role="switch" id="${id}" aria-labelledby="${id}-l" aria-checked="${bat}"><span class="u013-knob" aria-hidden="true"></span></button></div>`;
let dangXem = 0, monThem = 0;

// Số buổi và tỉ lệ đúng của 7 ngày gần nhất.
export function tuanQua(nhatKy, homNay) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = congNgay(homNay, i - 6);
    const ds = nhatKy.filter(x => x.ngay === d);
    const tong = ds.reduce((s, x) => s + x.tong, 0);
    return { ngay: d, buoi: ds.length, dung: tong ? Math.round(100 * ds.reduce((s, x) => s + x.dung, 0) / tong) : null };
  });
}

function baoCao(tienDo) {
  const tuan = tuanQua(tienDo.nhatKy, ngay());
  const max = Math.max(1, ...tuan.map(x => x.buoi));
  const buoi = tuan.reduce((s, x) => s + x.buoi, 0);
  const coHoc = tuan.filter(x => x.dung !== null);
  return `<section class="the"><h2>7 ngày qua</h2>
    <p class="mo">${buoi} buổi học${coHoc.length ? `, đúng trung bình ${Math.round(coHoc.reduce((s, x) => s + x.dung, 0) / coHoc.length)}%` : ''}.</p>
    <div class="tuan">${tuan.map(x => `<div title="${x.ngay}: ${x.buoi} buổi"><span>${x.buoi || ''}</span><i style="height:${Math.round(100 * x.buoi / max)}px"></i><span>${x.ngay.slice(8)}/${x.ngay.slice(5, 7)}</span></div>`).join('')}</div>
    <a class="nut rong" href="#/tro/in-phieu">In phiếu bài tập ra giấy</a></section>
    <section class="the"><h2>Tập đọc</h2>
      ${tienDo.tocDo.length ? tienDo.tocDo.slice(-5).reverse().map(x => `<p>${x.ngay.slice(8)}/${x.ngay.slice(5, 7)} · ${esc(x.bai)}: <b>${Number(x.tocDo)}</b> tiếng/phút</p>`).join('') : '<p class="mo">Chưa đo lần nào.</p>'}
      <p class="mo">Mốc cuối năm lớp ${Number(tienDo.lop)}: khoảng ${['40–60', '60–70', '70–80', '80–90', '90–100'][tienDo.lop - 1]} tiếng/phút.</p>
      ${tienDo.docSai.length ? `<p>Tiếng đang luyện lại: ${tienDo.docSai.map(x => esc(x.tu)).join(', ')}</p>` : ''}</section>`;
}

export function trangPhuHuynh(app) {
  const { goc, tienDo, dsDang } = app;
  const tim = id => dsDang.find(d => d.id === id);
  const haySai = Object.entries(tienDo.thongKe)
    .filter(([, t]) => t.sai > 0)
    .sort(([, a], [, b]) => b.sai / (b.dung + b.sai) - a.sai / (a.dung + a.sai));
  const trangThai = d => (tienDo.daKiemTra.includes(d.id) ? '✅' : '<span class="nhan">chưa kiểm tra</span>');

  goc.innerHTML = `
    <div class="ux">
    <h1>Dành cho bố mẹ</h1>
    <p></p>
    ${thanhTab('muc', 'Mục', ['Tiến độ', 'Cài đặt', 'Câu hỏi', 'Duyệt'])}
    <div data-pn>

    ${baoCao(tienDo)}
    <section class="the">
      <h2>Phần con hay sai</h2>
      ${haySai.length
        ? haySai.slice(0, 8).map(([id, t]) => `<p><strong>${esc(tim(id)?.ten || 'Câu bố mẹ thêm')}</strong><br>
            <span class="mo">Sai ${Number(t.sai)}/${Number(t.dung) + Number(t.sai)} lần. ${esc(tim(id)?.goiYPhuHuynh)}</span></p>`).join('')
        : '<p class="mo">Chưa có câu sai nào.</p>'}
      <p class="mo">${tienDo.onLai.length} câu đang trong lịch ôn lại.</p>
    </section>

    </div>
    <div data-pn>
    <section class="the">
      <h2>Hồ sơ các bé (${dsBe().ds.length}/${TOI_DA_BE})</h2>
      <p class="mo">Mỗi bé có tiến độ, sao và nhãn dán riêng. Sao lưu cũng làm riêng cho từng bé.</p>
      ${dsBe().ds.map((id, i) => `<div class="dong"><strong>${esc((id === dsBe().chon ? tienDo.ten : '') || theBe(id).ten)} · Lớp ${id === dsBe().chon ? Number(tienDo.lop) : theBe(id).lop}${id === dsBe().chon ? ' (đang chọn)' : ''}</strong><span class="hang">
        ${id === dsBe().chon ? '' : `<button type="button" class="nut nho" data-chon-be="${id}">Chọn</button>`}
        ${dsBe().ds.length > 1 ? `<button type="button" class="nut nho" data-xoa-be="${id}">Xoá</button>` : ''}</span></div>`).join('')}
      ${dsBe().ds.length < TOI_DA_BE ? '<button type="button" class="nut rong" id="them-be">Thêm một bé</button>' : '<p class="mo">Đã đủ 5 hồ sơ. Xoá bớt mới thêm được.</p>'}
    </section>
    <section class="the">
      <h2>${esc(tienDo.ten || 'Con')} đang học lớp mấy</h2>
      ${thanhTab('lop', 'Lớp', ['Lớp 1', 'Lớp 2', 'Lớp 3', 'Lớp 4', 'Lớp 5'])}
      <h2>Toán đang học đến đâu</h2>
      ${thanhTab('hocki', 'Học kì', ['Học kì 1', 'Học kì 2'])}
      <p class="mo">Học kì 1: chỉ hỏi phần thường học ở học kì 1. Học kì 2: cả năm. Việc chia theo học kì là ước lượng.</p>
    </section>
    <section class="the">
      <h2>Số buổi học mỗi ngày</h2>
      ${thanhTab('gioi-han', 'Số buổi', ['Không giới hạn', '1', '2', '3'])}
    </section>
    <section class="the">
      ${congTac('tudoc', 'Tự đọc to đề bài', tienDo.tuDocDe ?? tienDo.lop === 1)}
      ${congTac('tieng', 'Tiếng chuông', !tienDo.tatTieng)}
      ${congTac('toi', 'Giao diện tối', tienDo.toi)}
    </section>
    </div>
    <div data-pn>
    <section class="the">
      <h2>Thêm câu hỏi của bố mẹ (lớp ${Number(tienDo.lop)})</h2>
      <form id="them">
        ${thanhTab('mon-them', 'Môn', Object.values(MON))}
        ${oNhap('cauHoi', 'Câu hỏi', 'required maxlength="300"')}
        ${oNhap('dapAn', 'Đáp án đúng', 'required maxlength="100"')}
        ${oNhap('sai1', 'Đáp án sai 1', 'required maxlength="100"')}
        ${oNhap('sai2', 'Đáp án sai 2 (không bắt buộc)', 'maxlength="100"')}
        ${oNhap('giaiThich', 'Giải thích', 'maxlength="300"')}
        <p></p>
        <button class="nut chinh rong">Thêm câu</button>
      </form>
      ${tienDo.cauTuThem.map(c => `<p class="hang"><span>Lớp ${Number(c.lop || 2)} · ${esc(MON[c.mon] || MON.toan)}: ${esc(c.cauHoi)} → <strong>${esc(c.dapAn)}</strong></span><button class="nut nho" data-xoa="${esc(c.id)}">Xoá</button></p>`).join('')}
    </section>

    <section class="the">
      <h2>Sao lưu</h2>
      <p class="mo">Trình duyệt có thể tự xoá tiến độ. Nên xuất file mỗi tuần một lần.</p>
      <button class="nut rong" id="xuat">Xuất file sao lưu</button>
      <a class="nut rong" href="#/nguon">Nguồn và giấy phép</a><a class="nut rong" href="#/bat-dau">Trang giới thiệu</a>
      <label class="nut rong">Nhập file sao lưu <input type="file" id="nhap" accept=".json,application/json" hidden></label>
    </section>
    </div>
    <div data-pn>
    <h2>Duyệt nội dung lớp ${Number(tienDo.lop)}</h2>
    <p class="mo">Mở một dạng để xem câu hỏi. Thấy ổn thì đánh dấu đã kiểm tra (chỉ lưu trên máy này).</p>
    ${Object.entries(MON).map(([mon, tenMon]) => `<h2>${tenMon}</h2>` + accordion(dsDang.filter(x => x.mon === mon && x.lop === tienDo.lop).map(x => ({
      thuoc: `data-dang="${esc(x.id)}"`,
      hoi: `${esc(x.ten)} <span class="tt">${trangThai(x)}</span>`,
      dap: `<p class="mo">Yêu cầu cần đạt: ${esc(x.yeuCauCanDat)}</p><div class="mau"></div>
        ${x.cau ? '' : '<button type="button" class="nut nho" data-khac>Đề khác</button>'}
        <button type="button" class="nut nho" data-duyet>${tienDo.daKiemTra.includes(x.id) ? 'Bỏ đánh dấu' : 'Đã kiểm tra'}</button>`
    })))).join('')}
    </div></div>`;

  goc.querySelectorAll('[data-pn] .u044').forEach(x => ganAccordion(x));
  const pn = [...goc.querySelectorAll('[data-pn]')];
  const moMuc = i => { dangXem = i; pn.forEach((p, k) => (p.hidden = k !== i)); };
  moMuc(dangXem);
  tabs(goc.querySelector('#muc'), dangXem, i => {
    moMuc(i);
    // Tab học kì phải đo lại sau khi hiện ra.
    if (i === 1) { tabHocKi(); tabLop(); tabHan(); }
    if (i === 2) { tabMon(); ganONhap(goc.querySelector('#them')); }
  });
  const tabLop = () => tabs(goc.querySelector('#lop'), tienDo.lop - 1, k => { tienDo.lop = k + 1; app.luu(); app.ve(); });
  tabLop();
  const tabHocKi = () => tabs(goc.querySelector('#hocki'), tienDo.hocKi - 1, k => { tienDo.hocKi = k + 1; app.luu(); });
  tabHocKi();
  const tabHan = () => tabs(goc.querySelector('#gioi-han'), tienDo.gioiHan, k => { tienDo.gioiHan = k; app.luu(); });
  tabHan();
  const tabMon = () => tabs(goc.querySelector('#mon-them'), monThem, k => (monThem = k));
  tabMon();
  ganONhap(goc.querySelector('#them'));
  const gan = (id, doi) => {
    const b = goc.querySelector('#' + id);
    b.onclick = () => {
      const bat = b.getAttribute('aria-checked') !== 'true';
      b.setAttribute('aria-checked', String(bat));
      doi(bat);
      app.luu();
    };
  };
  gan('tudoc', bat => (tienDo.tuDocDe = bat));
  gan('tieng', bat => (tienDo.tatTieng = !bat));
  gan('toi', bat => { tienDo.toi = bat; app.nen(); });

  const form = goc.querySelector('#them');
  form.onsubmit = e => {
    e.preventDefault();
    const f = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    const sai = [f.sai1, f.sai2].filter(Boolean);
    f.mon = Object.keys(MON)[monThem];
    if (!f.cauHoi || !f.dapAn || !sai.length || new Set([f.dapAn, ...sai]).size !== sai.length + 1) {
      thongBao('Cần đủ câu hỏi và các đáp án khác nhau');
      return;
    }
    tienDo.cauTuThem.push({ id: `tu-${Date.now()}`, lop: tienDo.lop, mon: f.mon, cauHoi: f.cauHoi, dapAn: f.dapAn, sai, giaiThich: f.giaiThich });
    app.luu();
    app.ve();
    thongBao('Đã thêm câu hỏi');
  };

  goc.querySelectorAll('[data-xoa]').forEach(b => (b.onclick = async () => {
    if (!await xacNhan({ tieuDe: 'Xoá câu hỏi này?', noiDung: 'Câu này sẽ không được hỏi nữa.', nut: 'Xoá' })) return;
    const id = b.dataset.xoa;
    const cu = tienDo.cauTuThem.find(c => c.id === id), on = tienDo.onLai.filter(c => c.id === id);
    tienDo.cauTuThem = tienDo.cauTuThem.filter(c => c.id !== id);
    tienDo.onLai = tienDo.onLai.filter(c => c.id !== id);
    app.luu();
    app.ve();
    thongBao('Đã xoá câu hỏi', () => { tienDo.cauTuThem.push(cu); tienDo.onLai.push(...on); app.luu(); app.ve(); });
  }));

  const dong = c => `<p><strong>${esc(c.cauHoi)}</strong>${c.noi ? ` <em lang="en">(đọc: ${esc(c.noi)})</em>` : ''}${c.emoji ? ' ' + esc(c.emoji) : ''}</p>
    ${veHinh(c.hinh)}
    <p class="mo">Lựa chọn: ${(c.luaChon || []).map(esc).join(' · ') || 'nhập số'}<br>
    Đáp án: <strong>${esc(c.luaChon ? c.luaChon[c.dapAn] : c.dapAn)}</strong>. ${esc(c.giaiThich)}</p>`;

  goc.querySelectorAll('[data-dang]').forEach(khung => {
    const d = tim(khung.dataset.dang);
    const veMau = () => {
      khung.querySelector('.mau').innerHTML = d.cau
        ? d.cau.map(c => (c.bai ? `<p class="doan">${esc(c.bai)}</p>` : '') + dong(c)).join('<hr>')
        : dong(taoCau(d, Math.floor(Math.random() * 2 ** 31), tienDo.hocKi === 1 && d.lop === 2 && d.hocKi === 1 ? 100 : 1000));
    };
    khung.querySelector('.u044-q').addEventListener('click', () => { if (!khung.querySelector('.mau').innerHTML) veMau(); });
    const khac = khung.querySelector('[data-khac]');
    if (khac) khac.onclick = veMau;
    khung.querySelector('[data-duyet]').onclick = e => {
      const co = tienDo.daKiemTra.includes(d.id);
      tienDo.daKiemTra = co ? tienDo.daKiemTra.filter(x => x !== d.id) : [...tienDo.daKiemTra, d.id];
      app.luu();
      khung.querySelector('.tt').innerHTML = trangThai(d);
      e.target.textContent = co ? 'Đã kiểm tra' : 'Bỏ đánh dấu';
    };
  });

  const them = goc.querySelector('#them-be');
  if (them) them.onclick = () => app.doiBe('them');
  goc.querySelectorAll('[data-chon-be]').forEach(b => (b.onclick = () => app.doiBe('chon', Number(b.dataset.chonBe))));
  goc.querySelectorAll('[data-xoa-be]').forEach(b => (b.onclick = async () => {
    if (!await xacNhan({ tieuDe: 'Xoá hồ sơ bé này?', noiDung: 'Toàn bộ tiến độ, sao và nhãn dán của bé sẽ mất, không lấy lại được.', nut: 'Xoá' })) return;
    app.doiBe('xoa', Number(b.dataset.xoaBe));
    thongBao('Đã xoá hồ sơ');
  }));

  goc.querySelector('#xuat').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(tienDo, null, 2)], { type: 'application/json' }));
    a.download = `on-bai-sao-luu-${ngay()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  goc.querySelector('#nhap').onchange = async e => {
    const tep = e.target.files[0];
    if (!tep) return;
    try {
      const moi = kiemTraSaoLuu(JSON.parse(await tep.text()));
      if (!await xacNhan({ tieuDe: 'Thay toàn bộ tiến độ?', noiDung: 'Tiến độ trên máy này sẽ được thay bằng nội dung trong file.', nut: 'Thay' })) return;
      app.tienDo = moi;
      app.luu();
      app.ve();
      thongBao('Đã nhập file sao lưu');
    } catch {
      thongBao('File sao lưu không đúng định dạng');
    } finally {
      e.target.value = '';
    }
  };
}
