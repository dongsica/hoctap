// Soạn một phiên 10 câu cho một môn: tối đa 4 câu ôn, 2 câu bố mẹ thêm, còn lại là câu mới.
import { taoNgauNhien } from './math/index.js';
import { hamSinh as lop1 } from './math/lop1.js';
import { hamSinh as lop2 } from './math/lop2.js';
import { hamSinh as lop3 } from './math/lop3.js';
import { hamSinh as lop4 } from './math/lop4.js';
import { hamSinh as lop5 } from './math/lop5.js';
import { denHan } from './srs.js';

export const SO_CAU = 10, TOI_DA_ON = 4, TOI_DA_TU_THEM = 2;
const HAM = { 1: lop1, 2: lop2, 3: lop3, 4: lop4, 5: lop5 };
export const MON = { toan: 'Toán', tiengViet: 'Tiếng Việt', tiengAnh: 'Tiếng Anh' };

// Dạng Toán sinh đề bằng hàm; dạng Tiếng Việt, Tiếng Anh lấy từ danh sách câu soạn sẵn.
export function taoCau(dang, seed, max = 1000) {
  const r = taoNgauNhien(seed, max);
  if (!dang.cau) {
    const lop = dang.lop || 2;
    const cau = HAM[lop][dang.hamSinh](r);
    return { id: `${dang.id}:${seed}`, dang: dang.id, mon: 'toan', lop, ...cau };
  }
  const i = seed % dang.cau.length, goc = dang.cau[i];
  const luaChon = r.tron(goc.luaChon);
  return {
    ...goc, id: `${dang.id}:${i}`, dang: dang.id, mon: dang.mon, lop: dang.lop || 2, nganHang: true,
    kieu: 'chon', luaChon, dapAn: luaChon.indexOf(goc.luaChon[goc.dapAn])
  };
}

export function cauTuThem(r, c) {
  const ds = r.tron([c.dapAn, ...c.sai]);
  return { id: c.id, dang: 'tu-them', mon: c.mon || 'toan', lop: c.lop || 2, cauHoi: c.cauHoi, kieu: 'chon', luaChon: ds, dapAn: ds.indexOf(c.dapAn), giaiThich: c.giaiThich };
}

// Mức dễ: lấy đề có số nhỏ hơn trong vài lần sinh, nhưng bỏ những đề quá hiển nhiên.
const DO_LON = c => Math.max(0, ...(`${c.cauHoi} ${c.kieu === 'so' ? c.dapAn : c.luaChon[c.dapAn]}`.replace(/\u00a0/g, '').match(/\d+/g) || []).map(Number));

// 2 − 1, 5 × 1, 4 : 4, 20 − 20, điền dấu hai số bằng nhau: bé không phải nghĩ gì.
export function quaDe(cau) {
  const s = cau.replace(/(\d)[\u00a0 ](?=\d{3}(?!\d))/g, '$1').replace(/^(Nhẩm|Tính|Tính nhẩm): /, '');
  const bang = s.match(/^([\d,/]+) … ([\d,/]+)$/) || cau.match(/: ([\d ,/]+) … ([\d ,/]+)$/);
  if (bang) return bang[1] === bang[2];
  const m = s.match(/^(\d+) ([+−×:]) (\d+) = \?$/);
  if (!m) return false;
  const [a, b] = [Number(m[1]), Number(m[3])], dau = m[2];
  if (a < 2 || b < 2) return true;
  if (dau === '−') return a === b || a < 4;
  return dau === ':' && a === b;
}

function taoTheoMuc(dang, r, max, muc) {
  const moi = () => {
    let c = taoCau(dang, r.so(1, 2 ** 31 - 1), max);
    // Đôi khi vẫn để hai số bằng nhau cho bé nhận ra dấu =.
    for (let i = 0; !dang.cau && i < 30 && quaDe(c.cauHoi) && !(c.cauHoi.includes('…') && i === 0 && r() < 0.1); i++) c = taoCau(dang, r.so(1, 2 ** 31 - 1), max);
    return c;
  };
  let c = moi();
  // Chỉ ép số nhỏ khi đề đang có số lớn; đề số nhỏ thì để ngẫu nhiên cho đa dạng.
  for (let i = 1; !dang.cau && i < ({ 1: 6, 2: 2 }[muc] || 1) && DO_LON(c) > 20; i++) {
    const khac = moi();
    if (DO_LON(khac) < DO_LON(c)) c = khac;
  }
  if (muc === 1 && c.kieu === 'chon' && c.luaChon.length > 3) {
    const dung = c.luaChon[c.dapAn];
    const bo = r.tron(c.luaChon.filter(x => x !== dung)).slice(2);
    const luaChon = c.luaChon.filter(x => !bo.includes(x));
    c = { ...c, luaChon, dapAn: luaChon.indexOf(dung) };
  }
  return c;
}

const khoa = c => (c.nganHang ? c.id : c.cauHoi + JSON.stringify(c.hinh));

// 10 câu dò trình độ: trộn ba môn, ra ở mức Vừa, không lấy câu ôn lại.
export function taoPhienDo(dsDang, tienDo, homNay, seed) {
  const sach = { ...tienDo, muc: 2, onLai: [], cauTuThem: [], thongKe: {} };
  return [['toan', 4], ['tiengViet', 3], ['tiengAnh', 3]].flatMap(([mon, n]) => taoPhien(dsDang, sach, homNay, seed, mon).slice(0, n));
}

export function taoPhien(dsDang, tienDo, homNay, seed, mon) {
  const r = taoNgauNhien(seed);
  const ki1 = mon === 'toan' && tienDo.hocKi === 1;
  const cungLop = x => (x.lop || 2) === tienDo.lop;
  // Lớp 1 mức Dễ chưa đọc được đoạn dài (đọc hiểu luyện riêng ở Góc tập đọc, có người lớn kèm).
  const chuaDoc = d => tienDo.lop === 1 && (tienDo.muc || 1) === 1 && d.id.endsWith('docHieu');
  const cuaMon = dsDang.filter(d => d.mon === mon && cungLop(d) && !chuaDoc(d) && (!ki1 || d.hocKi === 1));
  const onCuaMon = tienDo.onLai.filter(x => (x.cau.mon || 'toan') === mon && cungLop(x.cau));
  const on = denHan(onCuaMon, homNay).slice(0, TOI_DA_ON).map(x => ({ ...x.cau, cauHoi: x.cau.cauHoi.replace(/^Số (\d+) gồm (\d+) và số mấy\?$/, '$1 − $2 = ?'), laOnLai: true }));
  const dangOn = new Set(tienDo.onLai.map(x => x.id));
  const them = r.tron(tienDo.cauTuThem.filter(c => (c.mon || 'toan') === mon && cungLop(c) && !dangOn.has(c.id)))
    .slice(0, TOI_DA_TU_THEM).map(c => cauTuThem(r, c));
  const phien = [...on, ...them];

  // Dạng con hay sai được xếp lên trước nhiều hơn một chút.
  const diem = new Map(cuaMon.map(d => {
    const t = tienDo.thongKe[d.id];
    return [d.id, r() - (t ? t.sai / (t.dung + t.sai) / 2 : 0)];
  }));
  const thuTu = [...cuaMon].sort((a, b) => diem.get(a.id) - diem.get(b.id));
  const daCo = new Set(phien.map(khoa));
  for (let i = 0; phien.length < SO_CAU && thuTu.length && i < 300; i++) {
    // Hết đề nhỏ thì quay về đề thường để vẫn đủ số câu.
    const c = taoTheoMuc(thuTu[i % thuTu.length], r, ki1 && tienDo.lop === 2 ? 100 : 1000, i < 60 ? tienDo.muc || 3 : 3);
    if (!daCo.has(khoa(c))) { daCo.add(khoa(c)); phien.push(c); }
  }
  return r.tron(phien);
}
