// Đánh vần rồi chọn hình. Dễ: tiếng đơn giản; Vừa: tiếng có vần khó hơn; Khó: từ ghép.
import { bao } from '../ui/bao.js';
import { dauTrang, tronMang, themMuc, thuongSao } from './chung.js';
import { mucCua } from '../muc.js';
import { esc } from '../ui/dom.js';
import { ICON } from '../ui/icons.js';
import { coGiongViet, docTiengViet } from '../sound.js';

const SO_CAU = 8;
// "mã ảnh:chữ" theo từng cấp.
export const CAP = [
  'bo:bò de:dê ga:gà ho:hổ le:lê na:na o:ô ghe:ghế tho:thỏ khi:khỉ nho:nho cho:chó meo:mèo cua:cua',
  'trau:trâu lon:lợn vit:vịt voi:voi ngua:ngựa gau:gấu ech:ếch ong:ong kien:kiến ran:rắn tom:tôm cam:cam oi:ổi mit:mít xoai:xoài quat:quạt thia:thìa coc:cốc choi:chổi bat:bát ngong:ngỗng chuoi:chuối dua:dứa vai:vải den:đèn soc:sóc',
  'huou-cao-co:hươu_cao_cổ gau-truc:gấu_trúc ca-heo:cá_heo ca-voi:cá_voi oc-sen:ốc_sên chuon-chuon:chuồn_chuồn bo-cau:bồ_câu su-tu:sư_tử thanh-long:thanh_long dua-hau:dưa_hấu du-du:đu_đủ sau-rieng:sầu_riêng chom-chom:chôm_chôm ca-rot:cà_rốt ca-chua:cà_chua bap-cai:bắp_cải su-hao:su_hào xe-dap:xe_đạp xe-may:xe_máy o-to:ô_tô tau-hoa:tàu_hoả dong-ho:đồng_hồ but-chi:bút_chì balo:ba_lô chia-khoa:chìa_khoá'
].map(s => s.split(' ').map(x => { const [id, chu] = x.split(':'); return { id, chu: chu.replace(/_/g, ' ') }; }));

const DAU = { '\u0301': 'sắc', '\u0300': 'huyền', '\u0309': 'hỏi', '\u0303': 'ngã', '\u0323': 'nặng' };
// Âm đầu và cách đọc khi đánh vần; xếp dài trước để khớp đúng.
const AM = [['ngh', 'ngờ'], ['ch', 'chờ'], ['gh', 'gờ'], ['gi', 'giờ'], ['kh', 'khờ'], ['ng', 'ngờ'], ['nh', 'nhờ'], ['ph', 'phờ'], ['qu', 'quờ'], ['th', 'thờ'], ['tr', 'trờ'],
  ['b', 'bờ'], ['c', 'cờ'], ['d', 'dờ'], ['đ', 'đờ'], ['g', 'gờ'], ['h', 'hờ'], ['k', 'cờ'], ['l', 'lờ'], ['m', 'mờ'], ['n', 'nờ'], ['p', 'pờ'], ['r', 'rờ'], ['s', 'sờ'], ['t', 'tờ'], ['v', 'vờ'], ['x', 'xờ']];

// "bò" → ['bờ', 'o', 'bo', 'huyền', 'bò'].
export function danhVan(tieng) {
  let dau = '';
  const khongDau = tieng.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, d => { dau = DAU[d]; return ''; }).normalize('NFC');
  const am = AM.find(([chu]) => khongDau.startsWith(chu) && khongDau.length > chu.length);
  const buoc = am ? [am[1], khongDau.slice(am[0].length), khongDau] : [khongDau];
  if (dau) buoc.push(dau, tieng);
  return buoc;
}

export function raDe(ds, dung, so) {
  return tronMang([dung, ...tronMang(ds.filter(x => x.id !== dung.id)).slice(0, so - 1)]);
}

export function trang(app) {
  const muc = mucCua(app.tienDo);
  const ds = CAP[muc - 1];
  const cac = tronMang(ds).slice(0, SO_CAU);
  const anh = m => `assets/nhan-biet/${m.id}.jpg`;
  let i = 0, dungNgay = 0;

  function khung(than) {
    app.goc.innerHTML = `<div class="ux tro nhan-biet danh-van">${dauTrang('Đánh vần, chọn hình')}${than}</div>`;
    themMuc(app, () => trang(app));
    return app.goc.querySelector('.danh-van');
  }

  function ve() {
    if (i >= cac.length) {
      thuongSao(app, 2);
      const goc = khung(`<section class="the nb-xong"><h2>Giỏi quá!</h2><p>Con chọn đúng ngay ${dungNgay}/${cac.length} hình và được thêm 2 sao.</p>
        <button type="button" class="nut chinh rong" data-lai>Làm tiếp</button></section>`);
      goc.querySelector('[data-lai]').onclick = () => trang(app);
      return;
    }
    const m = cac[i];
    const cacTieng = m.chu.split(' ').map(danhVan);
    const goc = khung(`
      <section class="the dv-chu"><b>${esc(m.chu)}</b>
        <p>Con đánh vần rồi chọn hình đúng.</p>
        <button type="button" class="nut" data-giup>${ICON.loa} Giúp con đánh vần</button>
        <div class="dv-buoc" role="status" hidden>${cacTieng.map(b => `<p>${b.map(x => `<span>${esc(x)}</span>`).join('')}</p>`).join('')}</div></section>
      <div class="nb-luoi nb-do">${raDe(ds, m, muc === 1 ? 2 : 3).map((x, k) => `<button type="button" class="the nb-o" data-id="${x.id}" aria-label="Hình ${k + 1}"><img src="${anh(x)}" alt=""></button>`).join('')}</div>
      <p class="mo">Câu ${i + 1}/${cac.length}</p>`);
    goc.querySelector('[data-giup]').onclick = () => {
      goc.querySelector('.dv-buoc').hidden = false;
      if (coGiongViet()) docTiengViet([...cacTieng.map(b => b.join(', ')), ...(cacTieng.length > 1 ? [m.chu] : [])].join('. '));
    };
    let sai = false;
    goc.querySelectorAll('[data-id]').forEach(b => (b.onclick = () => {
      const dung = b.dataset.id === m.id;
      bao(app, dung, dung ? { doc: `Đúng rồi! ${m.chu}` } : {});
      b.classList.add(dung ? 'dung' : 'sai');
      if (!dung) { sai = true; return; }
      goc.querySelectorAll('[data-id]').forEach(x => (x.disabled = true));
      if (!sai) dungNgay++;
      setTimeout(() => { if (goc.isConnected) { i++; ve(); } }, 1400);
    }));
  }
  ve();
}
