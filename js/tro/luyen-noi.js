// Luyện nói: nghe mẫu, ghi âm, nghe lại giọng mình rồi bố mẹ chấm.
// Bản ghi chỉ nằm trong bộ nhớ của trang, không gửi đi đâu và không lưu lại.
import { bao } from '../ui/bao.js';
import { dauTrang, tronMang, tuVung, thuongSao } from './chung.js';
import { esc } from '../ui/dom.js';
import { ICON } from '../ui/icons.js';
import { IG } from '../ui/hinh-game.js';
import { coGiongViet, docTiengViet, docTiengAnh } from '../sound.js';
import { capNhatTieng } from '../ui/tap-doc.js';
import { ngay } from '../srs.js';

const SO_CAU = 8, TOI_DA_GIAY = 10;
// Tự soạn, chưa được người duyệt. Lớp 1: tiếng; lớp 2–3: cụm từ; lớp 4–5: câu.
export const NOI = {
  1: 'ba,bà,cá,cỏ,bò,bố,mẹ,bé,dê,đa,lá,na,nơ,gà,ghế,nghé,nhà,chó,thỏ,khỉ',
  2: 'quả na,lá non,con trâu,bức tranh,chim sẻ,xe đạp,nắng vàng,làng quê,quyển vở,vỡ bát,hoa nở,dòng sông',
  3: 'con đường làng,lúa chín vàng,nước chảy róc rách,chú chim non,sân trường sạch sẽ,năm nay em lên lớp ba,cây xoài trĩu quả,trời trong xanh,suy nghĩ kĩ,nghỉ hè vui vẻ',
  4: 'Lúa nếp là lúa nếp làng.,Buổi trưa trời nắng chang chang.,Chị nhặt rau rồi luộc rau.,Đàn chim sẻ sà xuống sân.,Con trâu đang gặm cỏ non.,Trăng tròn treo trước ngõ.,Nước sông lững lờ trôi.,Mùa xuân cây lá xanh tươi.',
  5: 'Nồi đồng nấu ốc, nồi đất nấu ếch.,Những cánh buồm no gió lướt trên sóng.,Lá lành đùm lá rách.,Uống nước nhớ nguồn.,Một cây làm chẳng nên non.,Ăn quả nhớ kẻ trồng cây.,Trường em rợp bóng phượng vĩ.,Chúng em quyết tâm giữ gìn môi trường.'
};
// Câu (có dấu chấm) thì tách ở chỗ ".,", vì trong câu còn dấu phẩy.
export const tachNoi = lop => NOI[lop].split(NOI[lop].endsWith('.') ? /(?<=\.),/ : ',');

export function trang(app, tieng) {
  const lop = app.tienDo.lop, anh = tieng === 'anh';
  const kho = anh ? tuVung(app.dsDang, lop).map(t => t.en) : tachNoi(lop);
  const ds = tronMang(kho).slice(0, SO_CAU);
  let i = 0, dat = 0, may = null, luong = null, url = '', hen = 0, roi = false;

  const tat = () => { clearTimeout(hen); if (may?.state === 'recording') may.stop(); luong?.getTracks().forEach(t => t.stop()); luong = null; };
  const bo = () => { if (url) URL.revokeObjectURL(url); url = ''; };
  // Rời trang thì tắt micro ngay.
  window.addEventListener('hashchange', () => { roi = true; tat(); bo(); }, { once: true });

  function ve() {
    bo();
    const dau = `${dauTrang('Luyện nói')}<p class="hang ln-tieng"><a class="nut nho" href="#/tro/luyen-noi/viet" ${anh ? '' : 'aria-current="true"'}>Tiếng Việt</a><a class="nut nho" href="#/tro/luyen-noi/anh" ${anh ? 'aria-current="true"' : ''}>Tiếng Anh</a></p>`;
    if (i >= ds.length) {
      if (ds.length) thuongSao(app, 2);
      app.goc.innerHTML = `<div class="ux tro luyen-noi">${dau}<section class="the nb-xong"><h2>Giỏi quá!</h2><p>${ds.length ? `Con nói tốt ${dat}/${ds.length} lượt và được thêm 2 sao.` : 'Lớp này chưa có từ để luyện.'}</p><a class="nut chinh rong" href="#/">Về trang nhà</a></section></div>`;
      return;
    }
    const chu = ds[i];
    app.goc.innerHTML = `<div class="ux tro luyen-noi">${dau}
      <section class="the ln-the"><p class="ln-chu${chu.length > 14 ? ' dai' : ''}" ${anh ? 'lang="en"' : ''}>${esc(chu)}</p>
        ${anh || coGiongViet() ? `<button type="button" class="nut" data-mau>${ICON.loa} Nghe mẫu</button>` : '<p class="mo">Máy chưa có giọng tiếng Việt. Bố mẹ đọc mẫu nhé.</p>'}
        <button type="button" class="ln-ghi" data-ghi aria-pressed="false">🎤 <span>Bấm rồi nói</span></button>
        <button type="button" class="nut" data-nghe hidden>▶ Nghe con nói</button>
        <p class="mo" role="status" data-bao></p>
        <div class="hang ln-cham"><span>Bố mẹ chấm:</span><button type="button" class="nut chinh" data-cham="1">${IG.xong} Đọc đúng</button><button type="button" class="nut" data-cham="0">Cần đọc lại</button></div>
      </section>
      <p class="mo">Lượt ${i + 1}/${ds.length} · Tiếng ghi âm chỉ ở trên máy này, không gửi đi đâu.</p></div>`;
    const goc = app.goc.querySelector('.luyen-noi'), ghi = goc.querySelector('[data-ghi]'), nghe = goc.querySelector('[data-nghe]'), bao = goc.querySelector('[data-bao]');
    const nhan = (dang, t) => { ghi.setAttribute('aria-pressed', String(dang)); ghi.querySelector('span').textContent = t; };
    const mau = goc.querySelector('[data-mau]');
    if (mau) mau.onclick = () => (anh ? docTiengAnh(chu, true) : docTiengViet(chu));
    ghi.onclick = async () => {
      if (may?.state === 'recording') { tat(); return; }
      ghi.disabled = true;
      try {
        luong = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (roi || !goc.isConnected) { tat(); return; }
        const phan = [];
        may = new MediaRecorder(luong);
        may.ondataavailable = e => phan.push(e.data);
        may.onstop = () => {
          if (!goc.isConnected) return;
          bo();
          url = URL.createObjectURL(new Blob(phan, { type: may.mimeType }));
          nhan(false, 'Nói lại');
          nghe.hidden = false;
          bao.textContent = 'Bấm “Nghe con nói” rồi so với giọng mẫu.';
        };
        may.start();
        nhan(true, 'Đang nghe… bấm để dừng');
        bao.textContent = '';
        hen = setTimeout(tat, TOI_DA_GIAY * 1000);
      } catch {
        tat();
        bao.textContent = 'Không mở được micro. Cho phép micro trong trình duyệt, hoặc con đọc to cho bố mẹ nghe rồi chấm.';
      }
      ghi.disabled = false;
    };
    nghe.onclick = () => { new Audio(url).play().catch(() => { bao.textContent = 'Máy không phát lại được bản ghi.'; }); };
    goc.querySelectorAll('[data-cham]').forEach(b => (b.onclick = () => {
      tat();
      const dung = b.dataset.cham === '1';
      if (dung) dat++;
      // Tiếng Việt đọc chưa đúng thì hẹn đọc lại ở trang Tập đọc.
      if (!anh) for (const t of chu.toLowerCase().replace(/[.,]/g, '').split(' ')) {
        if (!dung) app.tienDo.docSai = capNhatTieng(app.tienDo.docSai, t, false, ngay());
      }
      if (!dung) app.luu();
      bao(app, dung, dung ? {} : { chu: 'Chưa đúng, mai con đọc lại nhé!' });
      i++; ve();
    }));
  }
  ve();
}
