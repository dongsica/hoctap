// Thẻ đáp án: Lucian #015 · bàn phím số: #480 · màn chúc mừng: #093
// Lucian UX/UI Prompt #015, #480, #093 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/
import { bao, LOI } from './bao.js';
import { esc } from './dom.js';
import { veDe } from './de.js';
import { mam, STICKER } from './mascot.js';
import { ICON } from './icons.js';
import { phaoGiay } from './lucian.js';
import { veHinh } from '../figures.js';
import { taoPhien, taoPhienDo, MON } from '../session.js';
import { TEN_MUC, mucCua, mucTuDiem, hetLuot } from '../muc.js';
import { capNhat, ngay } from '../srs.js';
import { docTiengAnh, loiTiengAnh, coGiongViet, docTiengViet } from '../sound.js';
import { accordion, ganAccordion } from './lucian2.js';
import { ganOViet } from '../viet-tay.js';

const KHEN = ['Đúng rồi!', 'Tuyệt vời!', 'Giỏi quá!', 'Chính xác!', 'Hay lắm!'];
let phim; // bộ nghe bàn phím thật của câu đang làm

export function trangHoc(app, mon) {
  const { goc, tienDo, dsDang } = app;
  const doTrinhDo = mon === 'do';
  if (!doTrinhDo && !Object.hasOwn(MON, mon)) { location.hash = '#/'; return; }
  if (!doTrinhDo && hetLuot(tienDo, ngay())) {
    goc.innerHTML = `<div class="ux ket"><section class="the"><h1>Hôm nay học đủ rồi!</h1><p class="mo">Con nghỉ mắt, chạy nhảy một lát. Mai mình học tiếp nhé.</p><a class="nut chinh rong" href="#/">Về trang nhà</a></section></div>`;
    return;
  }
  const tenMon = doTrinhDo ? 'Thử sức' : MON[mon];
  const phien = (doTrinhDo ? taoPhienDo : taoPhien)(dsDang, tienDo, ngay(), Date.now() % 2147483647, mon);
  // Lớp 1 mặc định tự đọc đề; bố mẹ bật tắt được cho mọi lớp.
  const tuDoc = tienDo.tuDocDe ?? tienDo.lop === 1;
  const loiDoc = c => [c.bai, c.cauHoi.replace(/…/g, ' chỗ trống ')].filter(Boolean).join('. ');
  const theoId = new Map(dsDang.map(d => [d.id, d]));
  const kq = [];
  let i = 0, soDung = 0;

  const tienDoCham = () => phien.map((_, k) => `<i class="${k in kq ? (kq[k] ? 'dung' : 'sai') : k === i ? 'nay' : ''}"></i>`).join('');

  function hoi() {
    phim?.abort();
    phim = new AbortController();
    const c = phien[i], d = theoId.get(c.dang);
    const chuaKiemTra = d && !tienDo.daKiemTra.includes(c.dang) && d.trangThai !== 'da_kiem_tra';
    goc.innerHTML = `
      <div class="ux hoc">
        <div class="hang"><a class="nut nho" href="#/">${ICON.thoat} Nghỉ</a><strong>${esc(tenMon)} · Câu ${i + 1}/${phien.length}</strong><span class="sao">⭐ ${soDung}</span></div>
        <div class="cham" aria-hidden="true">${tienDoCham()}</div>
        <section class="the de">
          <p class="mo">${c.laOnLai ? '🔁 Ôn lại · ' : ''}${esc(d?.ten || 'Câu bố mẹ thêm')} ${chuaKiemTra ? '<span class="nhan">chưa kiểm tra</span>' : ''}</p>
          ${c.bai ? `<p class="doan">${esc(c.bai)}</p>` : ''}
          ${veDe(c.cauHoi)}
          ${coGiongViet() ? `<button class="nut nho" id="docde" type="button">${ICON.tai} Đọc đề</button>` : ''}
          ${/^ta\d/.test(c.dang) || c.noi ? nutNghe(!loiTiengAnh(c).truoc) : ''}
          ${c.noi ? accordion([{ hoi: 'Bố mẹ đọc giúp', dap: `<strong lang="en">${esc(c.noi)}</strong>` }]) : ''}
          ${c.emoji ? `<div class="hinhlon">${esc(c.emoji)}</div>` : ''}
          ${veHinh(c.hinh)}
          ${c.mau ? `<p class="xep-mau">Nhìn mẫu: <b lang="en">${esc(c.mau)}</b></p>` : ''}
        </section>
        ${c.xep ? veXep(c) : c.kieu === 'chon'
          ? `<div class="u015 luachon n${c.luaChon.length} ${c.to ? 'to' : ''} ${c.luaChon.every(x => /^[<>=]$/.test(x)) ? 'dau' : ''}"><div class="u015-grp" role="group" aria-label="Các đáp án"><span class="u015-frame" aria-hidden="true"></span>
              ${c.luaChon.map((x, k) => `<button type="button" class="u015-opt" data-k="${k}"><span class="u015-dot" aria-hidden="true"></span><span>${esc(x)}</span></button>`).join('')}</div></div>`
          : `<div class="u480 ${tienDo.vietTay ? 'viet' : ''}"><section class="u480-c">
              <div class="cach-nhap"><button type="button" data-cach aria-pressed="${!!tienDo.vietTay}">${tienDo.vietTay ? 'Bấm số' : 'Viết tay'}</button></div>
              <p class="u480-so" aria-live="polite">?</p>
              <div class="o-viet"><canvas width="600" height="480" role="img" aria-label="Ô viết số bằng tay"></canvas><p class="mo">Viết từng chữ số rồi nhấc tay.</p></div>
              <div class="u480-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" class="u480-k" data-n="${n}"><span>${n}</span></button>`).join('')}
                <button type="button" class="u480-k" data-xoa aria-label="Xoá">${ICON.xoa}</button>
                <button type="button" class="u480-k" data-n="0"><span>0</span></button>
                <button type="button" class="u480-k ok" data-ok disabled><span>Xong</span></button>
              </div></section></div>`}
        <div id="phanhoi" aria-live="polite"></div>
      </div>`;

    ganAccordion(goc);
    const docDe = goc.querySelector('#docde');
    if (docDe) docDe.onclick = () => docTiengViet(loiDoc(c));
    if (tuDoc && !c.noi && coGiongViet()) docTiengViet(loiDoc(c));
    const { truoc } = loiTiengAnh(c);
    if (truoc || c.noi) ganNghe(truoc || c.noi)();
    if (c.xep) ganXep(c);
    else if (c.kieu === 'chon') ganLuaChon(c);
    else ganBanPhim(c);
  }

  // Hai nút nghe của câu tiếng Anh. Câu chưa có gì để nghe thì ẩn đến khi trả lời xong.
  function nutNghe(an) {
    return `<div class="hang nghe-anh" ${an ? 'hidden' : ''}><button class="nut chinh loa" id="nghe" type="button">${ICON.loa} Nghe</button>
      <button class="nut" id="nghe-cham" type="button">🐢 Nghe chậm</button></div>
      <p class="mo" id="khonggiong" role="status" hidden>Máy không phát được giọng tiếng Anh. Hãy mở bằng Chrome hoặc Safari, tăng âm lượng, hoặc nhờ bố mẹ đọc giúp.</p>`;
  }
  function ganNghe(chu) {
    const bao = () => { const p = goc.querySelector('#khonggiong'); if (p) p.hidden = false; };
    const doc = cham => () => { if (!docTiengAnh(chu, cham, bao)) bao(); };
    goc.querySelector('.nghe-anh').hidden = false;
    goc.querySelector('#nghe').onclick = doc(false);
    goc.querySelector('#nghe-cham').onclick = doc(true);
    return doc(false);
  }

  // Xếp chữ: bấm lần lượt các chữ cái để viết từ.
  function veXep(c) {
    const tu = c.luaChon[0], cach = tu.includes(' ') ? ' ' : '';
    let chu = tu.split(cach);
    for (let k = 0; k < 9 && chu.join(cach) === tu; k++) chu = chu.sort(() => Math.random() - 0.5);
    return `<div class="xep ${cach ? 'cau' : ''}"><p class="xep-o" aria-live="polite">${'<span></span>'.repeat(chu.length)}</p>
      <div class="xep-chu">${chu.map(x => `<button type="button" lang="en">${esc(x)}</button>`).join('')}</div>
      <button type="button" class="nut nho" data-lui>${ICON.xoa} Xoá chữ</button></div>`;
  }
  function ganXep(c) {
    const o = [...goc.querySelectorAll('.xep-o span')], da = [];
    const lui = goc.querySelector('[data-lui]');
    const ve = () => o.forEach((x, k) => (x.textContent = da[k]?.textContent || ''));
    goc.querySelectorAll('.xep-chu button').forEach(b => (b.onclick = () => {
      da.push(b);
      b.disabled = true;
      ve();
      if (da.length < o.length) return;
      const dung = da.map(x => x.textContent).join(c.luaChon[0].includes(' ') ? ' ' : '') === c.luaChon[0];
      lui.disabled = true;
      goc.querySelector('.xep-o').classList.add(dung ? 'dung' : 'sai');
      cham(dung);
    }));
    lui.onclick = () => { const b = da.pop(); if (b) b.disabled = false; ve(); };
  }

  function ganLuaChon(c) {
    const nut = [...goc.querySelectorAll('[data-k]')], khungChon = goc.querySelector('.u015-frame');
    nut.forEach(b => (b.onclick = () => {
      const k = Number(b.dataset.k), dung = k === c.dapAn;
      nut.forEach(x => (x.disabled = true));
      b.classList.add('chon', dung ? 'dung' : 'sai');
      nut[c.dapAn].classList.add('dung');
      // Khung viền trượt tới đáp án đúng.
      const dich = nut[c.dapAn];
      Object.assign(khungChon.style, { transition: 'none', left: b.offsetLeft + 'px', top: b.offsetTop + 'px', width: b.offsetWidth + 'px', height: b.offsetHeight + 'px' });
      void khungChon.offsetWidth;
      Object.assign(khungChon.style, { transition: '', opacity: 1, left: dich.offsetLeft + 'px', top: dich.offsetTop + 'px', width: dich.offsetWidth + 'px', height: dich.offsetHeight + 'px' });
      khungChon.style.setProperty('--k', 'var(--ux-mint)');
      cham(dung);
    }));
  }

  function ganBanPhim(c) {
    const man = goc.querySelector('.u480-so'), ok = goc.querySelector('[data-ok]');
    let so = '', xong = false;
    const ve = () => { man.textContent = so || '?'; ok.disabled = !so || xong; };
    const go = n => { if (!xong && so.length < 9) { so += n; ve(); } };
    const xoa = () => { if (!xong) { so = so.slice(0, -1); ve(); } };
    const nop = () => {
      if (xong || !so) return;
      xong = true;
      goc.querySelectorAll('.u480-k').forEach(b => (b.disabled = true));
      cham(Number(so) === c.dapAn);
    };
    goc.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => go(b.dataset.n)));
    const oViet = ganOViet(goc.querySelector('.o-viet canvas'), go, phim.signal);
    const doiCach = goc.querySelector('[data-cach]');
    doiCach.onclick = () => {
      tienDo.vietTay = !tienDo.vietTay;
      app.luu();
      oViet();
      goc.querySelector('.u480').classList.toggle('viet', tienDo.vietTay);
      doiCach.setAttribute('aria-pressed', String(tienDo.vietTay));
      doiCach.textContent = tienDo.vietTay ? 'Bấm số' : 'Viết tay';
    };
    goc.querySelector('[data-xoa]').onclick = xoa;
    ok.onclick = nop;
    document.addEventListener('keydown', e => {
      if (!man.isConnected) return;
      if (/^[0-9]$/.test(e.key)) go(e.key);
      else if (e.key === 'Backspace') xoa();
      else if (e.key === 'Enter' && !xong) { e.preventDefault(); nop(); }
    }, { signal: phim.signal });
  }

  function cham(dung) {
    const c = phien[i], d = theoId.get(c.dang);
    kq[i] = dung;
    // Câu dò trình độ không tính vào lịch ôn và thống kê.
    if (!doTrinhDo) {
      tienDo.onLai = capNhat(tienDo.onLai, { ...c, laOnLai: undefined }, dung, ngay());
      const t = (tienDo.thongKe[c.dang] ||= { dung: 0, sai: 0 });
      t[dung ? 'dung' : 'sai']++;
    }
    if (dung) { soDung++; if (!doTrinhDo) tienDo.sao++; }
    app.luu();
    const dapAn = c.kieu === 'chon' ? c.luaChon[c.dapAn] : c.dapAn;
    bao(app, dung, { doc: dung ? LOI.dung : `Chưa đúng. Đáp án đúng là ${dapAn}. Lần sau con thử lại nhé!`, an: true });
    // Trả lời xong thì nghe được đáp án tiếng Anh.
    const { sau } = loiTiengAnh(c);
    if (sau) { const doc = ganNghe(sau); if (!c.noi) setTimeout(() => { if (phien[i] === c) doc(); }, 2200); }
    goc.querySelector('.cham').innerHTML = tienDoCham();
    goc.querySelector('.sao').textContent = `⭐ ${soDung}`;

    goc.querySelector('#phanhoi').innerHTML = `
      <div class="phanhoi ${dung ? '' : 'chua'}">
        ${mam(dung)}
        <div><strong>${dung ? `✔ ${KHEN[i % KHEN.length]}` : '✖ Chưa đúng rồi'}</strong>
        ${dung ? '' : `<p class="dap-an">Đáp án đúng: <b>${esc(dapAn)}</b></p>`}
        <p>${esc(c.giaiThich)}</p>
        </div>
      </div>
      ${d?.goiYPhuHuynh ? accordion([{ hoi: 'Gợi ý cho bố mẹ', dap: esc(d.goiYPhuHuynh), mo: !dung }]) : ''}
      <button type="button" class="nut chinh rong" id="tiep">${i + 1 < phien.length ? `Câu tiếp ${ICON.tiep}` : 'Xong rồi 🎉'}</button>`;
    ganAccordion(goc.querySelector('#phanhoi'));
    const bang = goc.querySelector('#phanhoi');
    bang.className = dung ? 'mo-bang' : 'mo-bang chua';
    bang.scrollTop = 0;
    // Chừa chỗ để vẫn cuộn xem được đáp án phía sau bảng.
    goc.querySelector('.hoc').style.paddingBottom = bang.offsetHeight + 'px';
    const tiep = goc.querySelector('#tiep');
    tiep.onclick = () => { i++; if (i < phien.length) { hoi(); window.scrollTo(0, 0); } else ketThuc(); };
    tiep.focus({ preventScroll: true });
  }

  function ketThuc() {
    phim?.abort();
    if (doTrinhDo) return ketDo();
    const sticker = STICKER[tienDo.soPhien % STICKER.length];
    tienDo.soPhien++;
    tienDo.chang[mon] = (tienDo.chang[mon] || 0) + 1;
    tienDo.nhatKy = [...tienDo.nhatKy, { ngay: ngay(), mon, dung: soDung, tong: phien.length, muc: mucCua(tienDo), lop: tienDo.lop }].slice(-200);
    tienDo.ngayHoc = ngay();
    app.luu();
    goc.innerHTML = `
      <div class="ux ket">
        <canvas class="u093-cf" aria-hidden="true"></canvas>
        <div class="u093"><div class="u093-win">
          <span class="u093-bdg" aria-hidden="true">${sticker}</span>
          <p class="u093-wt">Hoan hô!</p>
          <p class="u093-ws">Bạn trả lời đúng ${soDung}/${phien.length} câu và có thêm một nhãn dán mới.</p>
          <span class="u093-st">⭐ +${soDung} sao</span>
          <p class="mo">${soDung < phien.length ? 'Câu chưa đúng sẽ được hỏi lại vào ngày mai.' : 'Bạn làm đúng hết!'} Giờ nghỉ mắt một lát nhé.</p>
          <a class="nut chinh rong" href="#/">Về trang nhà</a>
          <a class="nut rong" href="#/nhan-dan">Xem nhãn dán</a>
        </div></div>
      </div>`;
    window.scrollTo(0, 0);
    phaoGiay(goc.querySelector('canvas'));
  }

  function ketDo() {
    const muc = mucTuDiem(soDung, phien.length);
    tienDo.muc = muc;
    app.luu();
    goc.innerHTML = `<div class="ux ket"><section class="the"><h1>Xong rồi, giỏi lắm!</h1>
      <p>Đúng ${soDung}/${phien.length} câu. Mình chọn cho con mức <b>${TEN_MUC[muc - 1]}</b>.</p>
      <p class="mo">Đây chỉ là ước lượng. Bố mẹ đổi mức ở trang nhà bất cứ lúc nào.</p>
      <a class="nut chinh rong" href="#/">Về trang nhà</a></section></div>`;
    window.scrollTo(0, 0);
  }

  hoi();
}
