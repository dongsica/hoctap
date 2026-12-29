// Lời giải bài đọc hiểu: trích đúng câu trong bài thay vì chỉ bảo “đọc câu thứ hai”.
const tu = s => s.toLowerCase().match(/[\p{L}\d’]+/gu) || [];
const LUOI = /^(Đọc câu|Đọc lại|Câu (đầu|thứ|cuối|hai)|Câu:|“)/;

export function trichCau(dang) {
  if (!/-docHieu$/.test(dang.id)) return dang;
  return {
    ...dang,
    cau: dang.cau.map(c => {
      if (!c.bai || !LUOI.test(c.giaiThich)) return c;
      const ds = c.bai.match(/[^.!?]+[.!?]+”?/g).map(x => x.trim());
      const dap = new Set(tu(c.luaChon[c.dapAn])), hoi = new Set(tu(c.cauHoi));
      const diem = s => [...new Set(tu(s))].reduce((n, x) => n + (dap.has(x) ? 3 : 0) + (hoi.has(x) ? 1 : 0), 0);
      const hay = ds.reduce((a, b) => (diem(b) > diem(a) ? b : a));
      return { ...c, giaiThich: `Trong bài có câu: “${hay.replace(/[“”]/g, '')}”` };
    })
  };
}
