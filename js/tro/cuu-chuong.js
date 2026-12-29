// Công cụ Bảng cửu chương: xem bảng nhân, chia 2–9 và luyện 10 câu.
import { bao } from '../ui/bao.js';
import { dauTrang, tronMang, thuongSao, themMuc } from './chung.js';
import { thongSo, mucCua } from '../muc.js';
import { esc } from '../ui/dom.js';
import { hinh } from '../ui/hinh.js';
import { ICON } from '../ui/icons.js';

const BANG = [2, 3, 4, 5, 6, 7, 8, 9];

// Tạo một câu luyện. bang: 2..9, phep: 'nhan' | 'chia', ngauNhien: hàm trả số trong [0; 1).
export function taoCauLuyen(bang, phep, ngauNhien = Math.random) {
  if (!Number.isInteger(bang) || bang < 2 || bang > 9) throw new Error('Bảng phải là số nguyên từ 2 đến 9.');
  if (phep !== 'nhan' && phep !== 'chia') throw new Error("Phép phải là 'nhan' hoặc 'chia'.");
  const ng = () => {
    const x = Number(ngauNhien());
    return Number.isFinite(x) ? Math.min(0.999999999, Math.max(0, x)) : 0;
  };
  const so = Math.floor(ng() * 9) + 1;
  const chia = phep === 'chia';
  const a = chia ? bang * so : bang;
  const b = chia ? bang : so;
  const dapAn = chia ? so : bang * so;
  const cauHoi = `${a} ${chia ? ':' : '×'} ${b} = ?`;
  const max = chia ? 9 : 81;
  const nhieu = chia
    ? [dapAn - 1, dapAn + 1, dapAn - 2, dapAn + 2, dapAn + bang, dapAn - bang]
    : [dapAn - bang, dapAn + bang, dapAn - 1, dapAn + 1, dapAn - 2, dapAn + 2];
  const ung = tronMang([...new Set(nhieu.filter(v => v >= 1 && v <= max && v !== dapAn))], ng);
  for (let v = 1; ung.length < 3 && v <= max; v++) {
    if (v !== dapAn && !ung.includes(v)) ung.push(v);
  }
  const luaChon = tronMang([dapAn, ...ung.slice(0, 3)], ng);
  return { bang, phep, a, b, dapAn, cauHoi, luaChon };
}

// Phép tính thứ i (1..9) của bảng đang chọn, dùng cho phần Xem.
function phepThu(bang, phep, i) {
  return phep === 'chia'
    ? { chu: `${bang * i} : ${bang} = ${i}` }
    : { chu: `${bang} × ${i} = ${bang * i}` };
}

// Các nhóm chấm minh hoạ cho phép tính thứ i.
function minhHoa(bang, phep, i) {
  const tong = bang * i;
  const moTa = phep === 'chia'
    ? `Chia đều ${tong} chấm thành ${bang} nhóm, mỗi nhóm ${i} chấm.`
    : `${bang} nhóm, mỗi nhóm ${i} chấm. Tất cả có ${tong} chấm.`;
  const cham = '<span class="cc-cham"></span>'.repeat(i);
  const cot = Math.min(3, i);
  const nhom = Array.from({ length: bang }, () =>
    `<span class="cc-nhom"><span class="cc-cham-o" style="--cc-cot:${cot}" aria-hidden="true">${cham}</span><span class="cc-nhan">${i} chấm</span></span>`).join('');
  return `<div class="cc-minhhoa">
    <div class="cc-cacnhom" role="img" aria-label="${esc(moTa)}">${nhom}</div>
    <p class="cc-mota">${esc(moTa)}</p>
  </div>`;
}

export function trang(app) {
  const goc = app.goc;
  const cap = thongSo(app.tienDo.lop, mucCua(app.tienDo));
  const st = { bang: cap.bang[0], phep: 'nhan', cheDo: 'xem', chon: null, dsCau: [], viTri: 0, sai: [], xong: false };
  let daThuong = false;

  const taoLuot = () => {
    st.dsCau = Array.from({ length: cap.soCauNhan }, () => {
      const c = taoCauLuyen(st.bang, st.phep);
      // Mức dễ ít đáp án hơn: giữ đáp án đúng và bớt một đáp án sai.
      const bo = c.luaChon.filter(x => x !== c.dapAn).slice(cap.soDapAn - 1);
      return { ...c, luaChon: c.luaChon.filter(x => !bo.includes(x)) };
    });
    st.viTri = 0; st.sai = []; st.xong = false; daThuong = false;
  };

  const doiBang = () => {
    st.chon = null; st.dsCau = []; st.viTri = 0; st.sai = []; st.xong = false; daThuong = false;
    if (st.cheDo === 'luyen') taoLuot();
  };

  const xem = () => {
    const ds = Array.from({ length: 9 }, (_, k) => phepThu(st.bang, st.phep, k + 1));
    const dong = ds.map((p, k) =>
      `<button type="button" class="nut cc-dong${st.chon === k ? ' chon' : ''}" data-dong="${k}" aria-pressed="${st.chon === k}">${esc(p.chu)}</button>`).join('');
    return `<p class="cc-goiy">Bấm vào một phép tính để xem các nhóm chấm.</p>
      <div class="cc-ds">${dong}</div>
      ${st.chon === null ? '' : minhHoa(st.bang, st.phep, st.chon + 1)}`;
  };

  const luyen = () => {
    if (st.xong) {
      return `<div class="cc-xong">
        ${hinh('🎉', 'cc-mung')}
        <h2 tabindex="-1">Giỏi quá! Em đã làm xong ${st.dsCau.length} câu bảng ${st.bang}!</h2>
        <p>Em được thưởng 2 ngôi sao.</p>
        <button type="button" class="nut chinh" data-lai>${ICON.lamLai} Luyện lại</button>
      </div>`;
    }
    if (!st.dsCau.length) taoLuot();
    const cau = st.dsCau[st.viTri];
    const tiLe = Math.round((st.viTri / st.dsCau.length) * 100);
    const sai = st.sai.length > 0;
    const dap = cau.luaChon.map(d => {
      const daSai = st.sai.includes(d);
      return `<button type="button" class="nut cc-dap-an${daSai ? ' sai' : ''}" data-dap="${d}"${daSai ? ' disabled' : ''}>${d}</button>`;
    }).join('');
    return `<div class="cc-luyen">
      <div class="cc-tien">
        <div class="cc-vach" role="progressbar" aria-label="Tiến độ luyện tập" aria-valuemin="0" aria-valuemax="${st.dsCau.length}" aria-valuenow="${st.viTri}" aria-valuetext="Câu ${st.viTri + 1} trên ${st.dsCau.length}"><i style="width:${tiLe}%"></i></div>
        <span class="cc-dem">Câu ${st.viTri + 1}/${st.dsCau.length}</span>
      </div>
      <p class="cc-hoi">${esc(cau.cauHoi)}</p>
      <div class="cc-dapan">${dap}</div>
      <p class="cc-bao${sai ? ' sai' : ''}" role="status">${sai ? 'Chưa đúng, em chọn lại nhé!' : 'Chọn đáp án đúng em nhé!'}</p>
    </div>`;
  };

  function ve(focusSel) {
    const ghiChu = app.tienDo?.lop === 1
      ? '<p class="cc-ghichu">Ghi chú: Bảng cửu chương học từ lớp 2. Em xem trước cho quen nhé!</p>'
      : '';
    const nutPhep = [['nhan', 'Nhân'], ['chia', 'Chia']].map(([k, ten]) =>
      `<button type="button" class="nut cc-phep${st.phep === k ? ' chon' : ''}" data-phep="${k}" aria-pressed="${st.phep === k}">${ten}</button>`).join('');
    const nutBang = cap.bang.map(b =>
      `<button type="button" class="nut cc-so${st.bang === b ? ' chon' : ''}" data-bang="${b}" aria-pressed="${st.bang === b}">Bảng ${b}</button>`).join('');
    goc.innerHTML = `<div class="ux tro tro-cuu-chuong">${dauTrang('Bảng cửu chương')}
      <div class="cc-than">
        <div class="cc-chon">
          <div class="cc-nhomnut" role="group" aria-label="Chọn phép tính">${nutPhep}</div>
          <div class="cc-nhomnut cc-bang" role="group" aria-label="Chọn bảng">${nutBang}</div>
        </div>
        ${ghiChu}
        <div class="cc-che" role="group" aria-label="Chọn phần">
          <button type="button" class="nut cc-tab${st.cheDo === 'xem' ? ' chon' : ''}" data-che="xem" aria-pressed="${st.cheDo === 'xem'}">Xem bảng</button>
          <button type="button" class="nut cc-tab${st.cheDo === 'luyen' ? ' chon' : ''}" data-che="luyen" aria-pressed="${st.cheDo === 'luyen'}">Luyện tập</button>
        </div>
        <section class="the cc-noi">${st.cheDo === 'xem' ? xem() : luyen()}</section>
      </div>
    </div>`;
    themMuc(app, () => trang(app));
    const root = goc.querySelector('.tro-cuu-chuong');
    root.addEventListener('click', bam);
    if (focusSel) root.querySelector(focusSel)?.focus({ preventScroll: true });
  }

  function bam(e) {
    const nut = e.target instanceof Element
      ? e.target.closest('[data-phep],[data-bang],[data-che],[data-dong],[data-dap],[data-lai]')
      : null;
    if (!nut || nut.disabled) return;
    const d = nut.dataset;
    if (d.phep) {
      if (st.phep === d.phep) return;
      st.phep = d.phep; doiBang(); ve(`[data-phep="${d.phep}"]`);
    } else if (d.bang) {
      if (st.bang === Number(d.bang)) return;
      st.bang = Number(d.bang); doiBang(); ve(`[data-bang="${st.bang}"]`);
    } else if (d.che) {
      if (st.cheDo === d.che) return;
      st.cheDo = d.che; st.chon = null;
      if (d.che === 'luyen' && !st.dsCau.length) taoLuot();
      ve(`[data-che="${d.che}"]`);
    } else if (d.dong !== undefined) {
      st.chon = Number(d.dong); ve(`[data-dong="${st.chon}"]`);
    } else if (d.dap !== undefined) {
      const chon = Number(d.dap), cau = st.dsCau[st.viTri];
      if (chon === cau.dapAn) {
        bao(app, true);
        if (st.viTri + 1 >= st.dsCau.length) {
          st.xong = true;
          if (!daThuong) { daThuong = true; thuongSao(app, 2); }
          ve('.cc-xong h2');
        } else {
          st.viTri += 1; st.sai = []; ve('[data-dap]:not(:disabled)');
        }
      } else if (!st.sai.includes(chon)) {
        bao(app, false);
        st.sai.push(chon); ve('[data-dap]:not(:disabled)');
      }
    } else if (d.lai !== undefined) {
      taoLuot(); ve('[data-dap]');
    }
  }

  ve();
}
