// Hàm dùng chung cho Toán lớp 3–5.
import { chon } from './index.js';

export const TEN = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Lan', 'Minh', 'Nam'];

// Số tự nhiên viết kiểu sách giáo khoa: 1000, 25 000, 1 200 000.
export const so = n => (n < 10000 ? String(n) : String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0'));

// Số thập phân: v là số nguyên, d là số chữ số sau dấu phẩy. tp(1250, 2) = "12,5".
export function tp(v, d) {
  if (!d) return so(v);
  const s = String(v).padStart(d + 1, '0');
  const le = s.slice(-d).replace(/0+$/, '');
  return so(Number(s.slice(0, -d))) + (le ? ',' + le : '');
}

export const ucln = (a, b) => (b ? ucln(b, a % b) : a);

// Trắc nghiệm số: lấy 3 đáp án sai khác giá trị đáp án đúng.
export function chonSo(r, dung, ungVien, viet = so) {
  const sai = [...new Set(ungVien.filter(x => x >= 0 && x !== dung))].slice(0, 3);
  for (let k = 1; sai.length < 3; k++) if (!sai.includes(dung + k)) sai.push(dung + k);
  return chon(r, viet(dung), sai.map(viet));
}

// Trắc nghiệm phân số: các lựa chọn không được bằng giá trị nhau.
export function chonPS(r, [a, b], ungVien) {
  const giaTri = new Set([a / b]), sai = [];
  const them = ([x, y]) => {
    if (sai.length < 3 && x > 0 && y > 0 && !giaTri.has(x / y)) { giaTri.add(x / y); sai.push(`${x}/${y}`); }
  };
  ungVien.forEach(them);
  for (let k = 1; sai.length < 3; k++) them([a + k, b]);
  return chon(r, `${a}/${b}`, sai);
}

export const gon = (a, b) => [a / ucln(a, b), b / ucln(a, b)];
