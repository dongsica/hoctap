// Tách đề thành lời dặn và phần cần làm, để bé không lẫn câu hỏi với con số.
import { esc } from './dom.js';

// Chuỗi chỉ gồm số, dấu phép tính, chỗ trống và đơn vị đo.
const DON_VI = /(?<![\p{L}])(?:kg|km|cm²|cm³|dm²|dm³|mm²|m²|m³|cm|dm|mm|m|g|l|yến|tạ|tấn|giờ|phút|giây|đồng)(?![\p{L}²³])/gu;
const laPhep = s => /\d/.test(s) && /^[\d\s.,;?…()+−×:/=<>-]+$/.test(s.replace(DON_VI, ''));

export function tachDe(cau) {
  const dau = cau.match(/^([^\d?]+?):\s+(.+)$/);
  if (dau && laPhep(dau[2])) return { loi: dau[1], phep: dau[2].replace(/\.$/, '') };
  if (laPhep(cau)) return { loi: cau.includes('…') ? 'Điền số vào ô trống' : 'Tính', phep: cau };
  // Một câu nhắc rồi đến phép tính: phép tính vẫn vào khung riêng.
  const sau = cau.match(/^(.*\.)\s+(\d[^.]*= \?)$/);
  if (sau && laPhep(sau[2])) return { loi: sau[1], phep: sau[2] };
  // Bài có lời: phần cho biết ở trên, câu hỏi ở dòng riêng.
  const y = cau.split(/(?<=[.?])\s+(?=[\p{Lu}])/u);
  const k = y.findLastIndex(x => x.includes('?'));
  return k > 0 ? { cho: y.slice(0, k).join(' '), loi: y.slice(k).join(' ') } : { loi: cau };
}

// Con số trong lời văn được tô đỏ, phóng to. Tách trước khi thoát ký tự để không đụng mã HTML.
export const toSo = s => s.split(/(\d+(?:[ \u00a0]\d{3})*(?:,\d+)?)/).map((x, i) => (i % 2 ? `<b class="de-so">${x}</b>` : esc(x))).join('');

export function veDe(cau) {
  const { cho, loi, phep } = tachDe(cau);
  const o = '<span class="o-trong" role="img" aria-label="ô trống"></span>';
  return `${cho ? `<p class="de-cho">${toSo(cho)}</p>` : ''}<p class="cauhoi">${toSo(loi)}</p>${phep ? `<p class="de-phep">${esc(phep).replace(/…|\?/g, o)}</p>` : ''}`;
}
