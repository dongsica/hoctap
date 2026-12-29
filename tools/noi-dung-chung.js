// Khuôn dùng chung khi soạn câu hỏi.
// Câu chọn: [câu hỏi, đáp án đúng, [đáp án sai], giải thích, thêm]
export const C = (cauHoi, dung, sai, giaiThich, them = {}) => ({ cauHoi, luaChon: [dung, ...sai], dapAn: 0, giaiThich, ...them });
export const D = (id, ten, yeuCauCanDat, goiYPhuHuynh, cau) => ({ id, ten, yeuCauCanDat, goiYPhuHuynh, trangThai: 'chua_kiem_tra', cau });

// Mỗi dòng "câu hỏi|đúng|sai1|sai2|giải thích" (sai2 có thể bỏ trống).
export const bang = (s, them) => s.trim().split('\n').map(d => {
  const p = d.split('|').map(x => x.trim());
  if (p.length !== 5) throw new Error('Dòng sai định dạng: ' + d);
  const [hoi, dung, s1, s2, giai] = p;
  return C(hoi, dung, [s1, s2].filter(Boolean), giai, them);
});

// Đoạn đọc hiểu: [đoạn văn, bảng câu hỏi]
export const docHieu = ds => ds.flatMap(([bai, hoi]) => bang(hoi, { bai }));

// Từ vựng "en=nghĩa; en=nghĩa": nghe chọn nghĩa, và chọn từ tiếng Anh cho nghĩa.
export function tuVung(lop, id, ten, s) {
  const ds = s.split(';').map(x => x.trim().split('='));
  return D(`ta${lop}-${id}`, `Từ vựng: ${ten}`, 'Nhận biết, hiểu và dùng từ vựng theo chủ đề.', 'Đọc to từng từ cùng con, rồi đố ngược lại.',
    ds.flatMap(([en, vi], i) => {
      const khac = [ds[(i + 1) % ds.length], ds[(i + 3) % ds.length]];
      return [
        C('Nghe và chọn nghĩa đúng.', vi, khac.map(x => x[1]), `“${en}” nghĩa là “${vi}”.`, { noi: en }),
        C(`“${vi}” trong tiếng Anh là gì?`, en, khac.map(x => x[0]), `“${vi}” là “${en}”.`)
      ];
    }));
}
