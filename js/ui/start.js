// Trang bắt đầu: lời chào, cài đặt từng bước, cách học và câu hỏi thường gặp.
import { esc } from './dom.js';
import { dsBe, theBe, HINH_BE } from '../storage.js';
import { hinh } from './hinh.js';
import { mam } from './mascot.js';
import { accordion, ganAccordion, oNhap, ganONhap, buocThang, ganBuoc, theGoi, ganTheGoi } from './lucian2.js';

// Thẻ chọn: Lucian UX/UI Prompt #015 · ô tính năng: #214 (MIT, lucianlabs.dev/uxui-prompt)
const chonThe = (ten, muc, dangChon) => `<div class="u015 luachon chon-${ten} ${ten === 'lop' ? 'chon-lop' : ''}"><div class="u015-grp" role="radiogroup" aria-label="${ten}">
  ${muc.map(([v, chu, phu]) => `<button type="button" class="u015-opt ${v === dangChon ? 'chon' : ''}" role="radio" aria-checked="${v === dangChon}" data-${ten}="${v}">
    <span class="u015-dot" aria-hidden="true"></span><span>${chu}${phu ? `<small>${phu}</small>` : ''}</span></button>`).join('')}</div></div>`;

const TINH_NANG = [
  ['⏱️', '10 câu là xong', 'Mỗi buổi khoảng 10–15 phút, có điểm kết thúc. Không đếm giờ, không xếp hạng.'],
  ['🔁', 'Sai thì gặp lại', 'Câu làm sai được hỏi lại sau 1, 3 và 7 ngày.'],
  ['👦', 'Bố mẹ học cùng', 'Câu nào cũng có giải thích ngắn và gợi ý cho bố mẹ.'],
  ['📶', 'Không cần mạng', 'Mở một lần có mạng, lần sau dùng được cả khi mất mạng.']
];

const HOI = [
  ['Một buổi học diễn ra thế nào?', '<p>Chọn môn ở trang nhà. Bé trả lời 10 câu, mỗi câu xong có giải thích. Cuối buổi bé được một nhãn dán.</p>'],
  ['Bé chưa đọc thạo thì sao?', '<p>Bố mẹ đọc đề cho bé nghe. Nếu máy có giọng tiếng Việt, câu lớp 1 và lớp 2 có nút “Đọc đề”. Phần tiếng Anh có nút “Nghe”.</p>'],
  ['Dữ liệu của con lưu ở đâu?', '<p>Chỉ trên máy này, không gửi đi đâu. Vào <b>Bố mẹ → Câu hỏi</b> để xuất file sao lưu; trình duyệt có thể tự xoá dữ liệu.</p>'],
  ['Câu hỏi đã được kiểm tra chưa?', '<p>Chưa. Các dạng đều gắn nhãn “chưa kiểm tra”. Bố mẹ xem ở <b>Bố mẹ → Duyệt</b> và đánh dấu khi thấy ổn.</p>'],
  ['Cài vào điện thoại như app được không?', '<p><b>Android (Chrome):</b> menu ⋮ → Thêm vào màn hình chính.</p><p><b>iPhone (Safari):</b> nút Chia sẻ → Thêm vào MH chính.</p>']
];

export function trangBatDau(app) {
  const { goc, tienDo } = app;
  const lanDau = !tienDo.daBatDau;
  let lop = tienDo.lop, hocKi = tienDo.hocKi;
  let hinhBe = theBe(dsBe().chon).hinh;
  const themCon = lanDau && dsBe().ds.length > 1;

  const cachHoc = `<h2>Cách học</h2><p>Ba việc, lặp lại mỗi ngày.</p><ol class="cach">
    <li><b>Chọn môn</b><span>Toán, Tiếng Việt hoặc Tiếng Anh.</span></li>
    <li><b>Làm 10 câu</b><span>Bấm vào đáp án, hoặc bấm số rồi bấm “Xong”.</span></li>
    <li><b>Nhận nhãn dán</b><span>Nghỉ mắt, mai học tiếp.</span></li></ol>`;

  goc.innerHTML = `
    <div class="ux bat-dau">
      ${lanDau ? (dsBe().ds.length > 1 ? '<p><button type="button" class="nut nho" id="huy-be">Huỷ thêm bé</button></p>' : '') : '<p><a href="#/">Về trang nhà</a></p>'}
      <div class="mo-dau">${mam()}<strong>Ôn bài cùng Mầm</strong></div>
      ${themCon ? '' : `${theGoi('Mỗi ngày 10 phút, bố mẹ học cùng con', lanDau ? 'Bắt đầu' : 'Cài đặt lại')}
      <div class="u214"><div class="u214-gd tinh-nang">${TINH_NANG.map(([h, t, p]) => `<div class="u214-t"><i aria-hidden="true">${h}</i><b>${t}</b><small>${p}</small></div>`).join('')}</div></div>`}
      <h2 id="cai-dat">${themCon ? 'Hồ sơ cho con' : 'Cài đặt trong 1 phút'}</h2>
      ${buocThang(['Tên', 'Lớp', 'Học kì', 'Cách học'], [
        `<h2>Gọi bé là gì?</h2><p>Không bắt buộc. Tên chỉ lưu trên máy này.</p>${oNhap('tenBe', 'Tên của bé', `maxlength="30" autocomplete="off" value="${esc(tienDo.ten)}"`)}<p><b>Con chọn hình của mình</b></p><div class="chon-hinh" role="radiogroup" aria-label="Hình của bé">${HINH_BE.map(e => `<button type="button" role="radio" aria-checked="${e === hinhBe}" data-hinh="${e}">${hinh(e)}</button>`).join('')}</div>`,
        `<h2>Bé đang học lớp mấy?</h2><p>Hồ sơ này chỉ hiện bài của lớp đã chọn. Bố mẹ đổi được trong phần Bố mẹ.</p>${chonThe('lop', [1, 2, 3, 4, 5].map(n => [n, `Lớp ${n}`]), lop)}`,
        `<h2>Đang học đến đâu?</h2><p>Dùng để chọn phần Toán phù hợp. Đây là ước lượng.</p>${chonThe('hocki', [[1, 'Học kì 1', 'Chỉ hỏi phần thường học ở học kì 1'], [2, 'Học kì 2', 'Hỏi cả năm']], hocKi)}`,
        cachHoc
      ])}
      ${themCon ? '' : `<h2>Hướng dẫn cho bố mẹ</h2>
      ${accordion(HOI.map(([hoi, dap]) => ({ hoi, dap })))}`}
      <p class="mo"><a href="#/nguon">Nguồn và giấy phép</a></p>
    </div>`;

  const nutHinh = [...goc.querySelectorAll('[data-hinh]')];
  nutHinh.forEach(b => (b.onclick = () => {
    hinhBe = b.dataset.hinh;
    nutHinh.forEach(x => x.setAttribute('aria-checked', String(x === b)));
  }));
  if (!themCon) ganTheGoi(goc, () => {
    goc.querySelector('.u042').scrollIntoView({ block: 'center' });
    goc.querySelector('.u042-next').focus({ preventScroll: true });
  });
  const huy = goc.querySelector('#huy-be');
  if (huy) huy.onclick = () => app.doiBe('xoa', dsBe().chon);
  ganONhap(goc);
  ganAccordion(goc);
  for (const ten of ['lop', 'hocki']) {
    const nut = [...goc.querySelectorAll(`[data-${ten}]`)];
    nut.forEach(b => (b.onclick = () => {
      nut.forEach(x => { x.classList.toggle('chon', x === b); x.setAttribute('aria-checked', String(x === b)); });
      if (ten === 'lop') lop = Number(b.dataset[ten]); else hocKi = Number(b.dataset[ten]);
    }));
  }
  ganBuoc(goc.querySelector('.u042'), {
    chuCuoi: 'Vào học',
    khiXong: () => {
      Object.assign(tienDo, { ten: goc.querySelector('#f-tenBe').value.trim().slice(0, 30), lop, hocKi, hinh: hinhBe, daBatDau: true });
      app.luu();
      location.hash = '#/';
    }
  });
}
