// Mức Dễ / Vừa / Khó theo từng lớp. Mọi con số về độ khó nằm ở đây để dễ chỉnh.
export const TEN_MUC = ['Dễ', 'Vừa', 'Khó'];
export const mucCua = tienDo => ([1, 2, 3].includes(tienDo.muc) ? tienDo.muc : 1);

const day = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// Mỗi dòng: [Dễ, Vừa, Khó].
const BANG = {
  ghepCap: { 1: [3, 4, 6], 2: [3, 4, 6], 3: [4, 6, 6], 4: [4, 6, 6], 5: [4, 6, 6] },
  ghepToan: {
    1: [{ gioiHan: 5 }, { gioiHan: 10 }, { gioiHan: 10 }],
    2: [{ gioiHan: 10 }, { gioiHan: 20 }, { gioiHan: 100 }],
    3: [{ gioiHan: 20 }, { bang: day(2, 5) }, { bang: day(2, 9) }],
    4: [{ bang: day(2, 5) }, { bang: day(2, 9) }, { bang: day(2, 9) }],
    5: [{ bang: day(2, 5) }, { bang: day(2, 9) }, { bang: day(2, 9) }]
  },
  soThe: { 1: [6, 8, 12], 2: [6, 10, 15], 3: [8, 12, 20], 4: [8, 12, 20], 5: [8, 12, 20] },
  // Lớp 2 học bảng 2 và 5; mức Khó cho xem trước bảng 3, 4.
  cuuChuong: {
    1: [[2], [2], [2, 5]],
    2: [[2], [2, 5], [2, 3, 4, 5]],
    3: [day(2, 5), day(2, 7), day(2, 9)],
    4: [day(2, 9), day(2, 9), day(2, 9)],
    5: [day(2, 9), day(2, 9), day(2, 9)]
  },
  xepSoChu: { 1: [3, 3, 4], 2: [3, 4, 5], 3: [4, 5, 7], 4: [5, 6, 8], 5: [5, 7, 8] }
};

export function thongSo(lop, muc) {
  const l = BANG.soThe[lop] ? lop : 2, i = muc - 1;
  return {
    soCap: BANG.ghepCap[l][i], toan: BANG.ghepToan[l][i], soThe: BANG.soThe[l][i], bang: BANG.cuuChuong[l][i],
    soChu: BANG.xepSoChu[l][i], soCauXep: [3, 4, 5][i], soCauNhan: [5, 8, 10][i], soDapAn: [3, 3, 4][i]
  };
}

// Gợi ý đổi mức: hai buổi gần nhất ở mức đang chọn đều rất tốt hoặc đều khó quá.
export function goiYMuc(tienDo) {
  const muc = mucCua(tienDo);
  const ds = tienDo.nhatKy.filter(x => x.muc === muc && x.lop === tienDo.lop).slice(-2);
  if (ds.length < 2) return 0;
  if (muc < 3 && ds.every(x => x.dung >= x.tong * 0.9)) return muc + 1;
  if (muc > 1 && ds.every(x => x.dung <= x.tong * 0.4)) return muc - 1;
  return 0;
}

// Kết quả 10 câu dò (làm ở mức Vừa) suy ra mức nên bắt đầu.
export const mucTuDiem = (dung, tong) => (dung >= tong * 0.8 ? 3 : dung >= tong * 0.5 ? 2 : 1);

export const hetLuot = (tienDo, homNay) => tienDo.gioiHan > 0 && tienDo.nhatKy.filter(x => x.ngay === homNay).length >= tienDo.gioiHan;
