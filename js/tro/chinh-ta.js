// Luyện chính tả từng cặp âm hay nhầm, làm nhiều lần cho nhớ. Câu sai hỏi lại cuối lượt.
import { dauTrang, tronMang, thuongSao } from './chung.js';
import { esc } from '../ui/dom.js';
import { bao } from '../ui/bao.js';

const SO_CAU = 10;
// "đúng/sai", cách nhau bằng dấu phẩy. Xếp từ dễ đến khó.
export const NHOM = [
  { id: 'ck', ten: 'c hay k', meo: 'k đứng trước i, e, ê. Còn lại viết c.', cap: 'con cá/con ká,cái ca/cái ka,cái kéo/cái céo,con kiến/con ciến,cái kẹo/cái cẹo,dòng kẻ/dòng cẻ,quả cam/quả kam,cây cỏ/cây kỏ,con cua/con kua,cái kim/cái cim,kể chuyện/cể chuyện,con kênh/con cênh,cổ vũ/kổ vũ,cái cân/cái kân,kì đà/cì đà,củ cải/kủ kải,cái cốc/cái kốc,bà kể/bà cể' },
  { id: 'ggh', ten: 'g, gh hay gi', meo: 'gh đứng trước i, e, ê. Còn lại viết g. “gì” dùng để hỏi.', cap: 'con gà/con ghà,cái ghế/cái gế,ghi bài/gi bài,ghé thăm/gé thăm,ghẹ biển/gẹ biển,gỗ lim/ghỗ lim,nhà ga/nhà gha,ghép hình/gép hình,cái gối/cái ghối,gõ cửa/ghõ cửa,ghê sợ/gê sợ,ghi nhớ/gi nhớ,cái gì/cái ghì,gỡ rối/ghỡ rối,gọn gàng/ghọn ghàng,con ghẹ/con gẹ' },
  { id: 'ngngh', ten: 'ng hay ngh', meo: 'ngh đứng trước i, e, ê. Còn lại viết ng.', cap: 'con nghé/con ngé,nghỉ hè/ngỉ hè,nghe nhạc/nge nhạc,bắp ngô/bắp nghô,con ngỗng/con nghỗng,ngôi nhà/nghôi nhà,suy nghĩ/suy ngĩ,củ nghệ/củ ngệ,cá ngừ/cá nghừ,ngủ say/nghủ say,con ngựa/con nghựa,nghiêng ngả/ngiêng ngả,ngọt ngào/nghọt nghào,đề nghị/đề ngị,ngón tay/nghón tay,nghề nghiệp/ngề ngiệp' },
  { id: 'chtr', ten: 'ch hay tr', meo: 'Đọc to cả cụm từ để chọn đúng.', cap: 'quả chanh/quả tranh,bức tranh/bức chanh,con trâu/con châu,cái chổi/cái trổi,cây tre/cây che,che mưa/tre mưa,con chó/con tró,buổi trưa/buổi chưa,chăm chỉ/trăm trỉ,một trăm/một chăm,cái chăn/cái trăn,mặt trời/mặt chời,trong veo/chong veo,chong chóng/trong tróng,con chim/con trim,trường học/chường học' },
  { id: 'sx', ten: 's hay x', meo: 'Đọc to cả cụm từ để chọn đúng.', cap: 'chim sẻ/chim xẻ,xe đạp/se đạp,dòng sông/dòng xông,xôi gấc/sôi gấc,nước sôi/nước xôi,ngôi sao/ngôi xao,xinh xắn/sinh sắn,sạch sẽ/xạch xẽ,quả xoài/quả soài,con sâu/con xâu,mùa xuân/mùa suân,sân trường/xân trường,lá sen/lá xen,xanh biếc/sanh biếc,củ sả/củ xả,xếp hàng/sếp hàng' },
  { id: 'ln', ten: 'l hay n', meo: 'Đọc chậm, chú ý đầu lưỡi khi đọc l và n.', cap: 'quả na/quả la,lá cây/ná cây,nón lá/lón ná,lúa non/núa lon,con nai/con lai,lo lắng/no nắng,nắng to/lắng to,nấu cơm/lấu cơm,lạnh lẽo/nạnh nẽo,hoa nở/hoa lở,làng quê/nàng quê,nước lọc/lước nọc,núi cao/lúi cao,lễ phép/nễ phép' },
  { id: 'hoinga', ten: 'dấu hỏi hay ngã', meo: 'Đọc to: dấu ngã lên giọng gãy giữa chừng, dấu hỏi hạ rồi mới lên.', cap: 'quyển vở/quyển vỡ,vỡ bát/vở bát,suy nghĩ/suy nghỉ,nghỉ ngơi/nghĩ ngơi,con thỏ/con thõ,cái mũ/cái mủ,quả ổi/quả ỗi,bữa cơm/bửa cơm,cửa sổ/cữa sỗ,sữa chua/sửa chua,sửa xe/sữa xe,con hổ/con hỗ,cái võng/cái vỏng,dễ dàng/dể dàng,chăm chỉ/chăm chĩ,gỗ lim/gổ lim' }
].map(n => ({ ...n, cap: n.cap.split(',').map(x => x.split('/')) }));

// Mỗi lớp chỉ thấy phần vừa sức.
export const NHOM_LOP = { 1: ['ck', 'ggh', 'ngngh'], 2: ['ck', 'ggh', 'ngngh', 'chtr', 'sx'], 3: ['chtr', 'sx', 'ln', 'hoinga'] };

export function trang(app, chon) {
  const cuaLop = NHOM.filter(n => (NHOM_LOP[app.tienDo.lop] || []).includes(n.id));
  const nhom = cuaLop.find(n => n.id === chon);
  if (!nhom) {
    app.goc.innerHTML = `<div class="ux tro chinh-ta">${dauTrang('Luyện chính tả')}<div class="luoi-the">${cuaLop.map((n, k) =>
      `<a class="the-to" href="#/tro/chinh-ta/${n.id}" style="--m:${['#119C72', '#2F7BE0', '#D93A55'][k % 3]}"><b>${n.ten}</b><small>10 từ một lượt</small></a>`).join('')}</div></div>`;
    return;
  }
  const hang = tronMang(nhom.cap).slice(0, SO_CAU);
  const tong = hang.length;
  let dungNgay = 0, lam = 0;
  const daSai = new Set();
  const khung = than => {
    app.goc.innerHTML = `<div class="ux tro chinh-ta">${dauTrang(nhom.ten, '#/tro/chinh-ta')}${than}</div>`;
    return app.goc.querySelector('.chinh-ta');
  };

  function ve() {
    if (!hang.length) {
      thuongSao(app, 2);
      const goc = khung(`<section class="the nb-xong"><h2>Giỏi quá!</h2><p>Con viết đúng ngay ${dungNgay}/${tong} từ và được thêm 2 sao.</p>
        <button type="button" class="nut chinh rong" data-lai>Làm tiếp</button></section>`);
      goc.querySelector('[data-lai]').onclick = () => trang(app, chon);
      return;
    }
    const [dung, sai] = hang[0];
    const goc = khung(`<p class="the ct-meo">${esc(nhom.meo)}</p><h2>Từ nào viết đúng?</h2>
      <div class="ct-hai">${tronMang([dung, sai]).map(t => `<button type="button" class="the" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      <p class="mo" role="status">Đã xong ${lam}/${tong}</p>`);
    goc.querySelectorAll('[data-t]').forEach(b => (b.onclick = () => {
      const ok = b.dataset.t === dung;
      goc.querySelectorAll('[data-t]').forEach(x => { x.disabled = true; x.classList.add(x.dataset.t === dung ? 'dung' : 'sai'); });
      bao(app, ok, ok ? {} : { chu: `Chưa đúng. Viết đúng là “${dung}”.` });
      const cau = hang.shift();
      // Sai thì làm lại ở cuối lượt cho tới khi đúng.
      if (ok) { lam++; if (!daSai.has(dung)) dungNgay++; } else { daSai.add(dung); hang.push(cau); }
      setTimeout(() => { if (goc.isConnected) ve(); }, ok ? 800 : 2000);
    }));
  }
  ve();
}
