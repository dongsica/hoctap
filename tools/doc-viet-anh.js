// Từ mỗi câu "Nghe và chọn …" của bài từ vựng, sinh thêm câu đọc từ và câu xếp chữ.
export function themDocViet(dang, lop) {
  if (/-(so|thu|lenh|chao|mauCau|dienTu|docHieu)$/.test(dang.id)) return dang;
  const tu = dang.cau.filter(c => c.noi && /^Nghe và chọn (hình|nghĩa) đúng/.test(c.cauHoi))
    .map(c => ({ en: c.noi, dap: c.luaChon[c.dapAn], hinh: /hình/.test(c.cauHoi), giaiThich: c.giaiThich }));
  if (tu.length < 3) return dang;
  const cau = [...dang.cau];
  tu.forEach((x, i) => {
    const khac = [tu[(i + 2) % tu.length], tu[(i + 5) % tu.length === i ? (i + 1) % tu.length : (i + 5) % tu.length]];
    const chung = { dapAn: 0, giaiThich: x.giaiThich };
    cau.push(x.hinh
      ? { cauHoi: `Đọc từ “${x.en}” rồi chọn hình.`, luaChon: [x.dap, ...khac.map(k => k.dap)], tu: x.en, to: true, ...chung }
      : { cauHoi: `Đọc từ “${x.en}”. Từ này nghĩa là gì?`, luaChon: [x.dap, ...khac.map(k => k.dap)], tu: x.en, ...chung });
    if (!x.hinh && !dang.cau.some(c => c.cauHoi === `“${x.dap}” trong tiếng Anh là gì?`)) cau.push({ cauHoi: `“${x.dap}” tiếng Anh là từ nào?`, luaChon: [x.en, ...khac.map(k => k.en)], ...chung });
    // Viết: xếp các chữ cái. Lớp 1 chỉ từ ngắn và được nhìn mẫu.
    if (/^[a-z]{3,8}$/.test(x.en) && (lop > 1 || x.en.length <= 4)) {
      cau.push({
        cauHoi: x.hinh ? 'Xếp chữ thành tên tiếng Anh của hình.' : `Xếp chữ: “${x.dap}” tiếng Anh viết thế nào?`,
        luaChon: [x.en], xep: true, ...(x.hinh ? { emoji: x.dap } : {}), ...(lop === 1 ? { mau: x.en } : {}), ...chung
      });
    }
  });
  return { ...dang, cau };
}
