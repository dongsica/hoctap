// Công cụ chung cho hàm sinh đề. Cùng seed thì ra cùng đề.
export function taoNgauNhien(seed, max = 1000) {
  let a = seed >>> 0;
  const r = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.max = max; // phạm vi số: 100 ở học kì 1, 1000 cả năm
  r.so = (min, max) => min + Math.floor(r() * (max - min + 1));
  r.lay = ds => ds[r.so(0, ds.length - 1)];
  r.tron = ds => {
    const kq = [...ds];
    for (let i = kq.length - 1; i > 0; i--) {
      const j = r.so(0, i);
      [kq[i], kq[j]] = [kq[j], kq[i]];
    }
    return kq;
  };
  // n số khác nhau trong [min, max]
  r.khacNhau = (n, min, max) => {
    const s = new Set();
    while (s.size < n) s.add(r.so(min, max));
    return [...s];
  };
  return r;
}

// Câu trắc nghiệm: đáp án đúng + các đáp án sai, đã trộn và bỏ trùng.
export function chon(r, dung, sai) {
  const ds = r.tron([...new Set([String(dung), ...sai.map(String)])]);
  return { kieu: 'chon', luaChon: ds, dapAn: ds.indexOf(String(dung)) };
}

// Câu trả lời bằng số.
export const nhap = dapAn => ({ kieu: 'so', dapAn });

const CHU = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

export function docSo(n) {
  if (n === 1000) return 'một nghìn';
  if (n < 10) return CHU[n];
  const tram = Math.floor(n / 100), chuc = Math.floor(n / 10) % 10, dv = n % 10;
  const kq = [];
  if (tram) kq.push(CHU[tram], 'trăm');
  if (tram && !chuc && dv) kq.push('linh', CHU[dv]);
  if (chuc === 1) kq.push('mười');
  if (chuc > 1) kq.push(CHU[chuc], 'mươi');
  if (chuc && dv) {
    if (dv === 1 && chuc > 1) kq.push('mốt');
    else if (dv === 4 && chuc > 1) kq.push('tư');
    else if (dv === 5) kq.push('lăm');
    else kq.push(CHU[dv]);
  }
  return kq.join(' ');
}

export function soLanNho(a, b) {
  let nho = 0, dem = 0;
  while (a || b) {
    nho = (a % 10) + (b % 10) + nho >= 10 ? 1 : 0;
    dem += nho;
    a = Math.floor(a / 10);
    b = Math.floor(b / 10);
  }
  return dem;
}

export function soLanMuon(a, b) {
  let muon = 0, dem = 0;
  while (a || b) {
    muon = (a % 10) - muon < (b % 10) ? 1 : 0;
    dem += muon;
    a = Math.floor(a / 10);
    b = Math.floor(b / 10);
  }
  return dem;
}
