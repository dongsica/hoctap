// Ôn lại câu sai sau 1, 3, 7 ngày. Ngày tính theo giờ trên máy, dạng YYYY-MM-DD.
export const KHOANG = [1, 3, 7];

export function ngay(d = new Date()) {
  const p = x => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function congNgay(chuoi, so) {
  const [y, m, d] = chuoi.split('-').map(Number);
  return ngay(new Date(y, m - 1, d + so, 12));
}

// Trả về danh sách ôn mới sau khi trả lời một câu.
export function capNhat(onLai, cau, dung, homNay) {
  const cu = onLai.find(x => x.id === cau.id);
  const khac = onLai.filter(x => x.id !== cau.id);
  if (!dung) {
    return [...khac, { id: cau.id, cau, buoc: 0, henNgay: congNgay(homNay, KHOANG[0]), soLanSai: (cu?.soLanSai || 0) + 1 }];
  }
  if (!cu) return onLai;
  if (cu.henNgay > homNay) return onLai; // chưa đến hẹn thì không tính
  const buoc = cu.buoc + 1;
  if (buoc >= KHOANG.length) return khac;
  return [...khac, { ...cu, buoc, henNgay: congNgay(homNay, KHOANG[buoc]) }];
}

export const denHan = (onLai, homNay) =>
  onLai.filter(x => x.henNgay <= homNay).sort((a, b) => a.henNgay.localeCompare(b.henNgay));
