// Đọc chữ số bé viết bằng tay, chạy ngay trên máy (kiểu "đám mây điểm" $P, so với nét mẫu).
const N = 32;

// Nét mẫu: mỗi số vài kiểu viết; mỗi nét là chuỗi "x,y" trên khung 10 × 16, cách nhau bằng "|".
const MAU = {
  0: ['5,0 2,2 1,8 2,14 5,16 8,14 9,8 8,2 5,0', '5,0 1,4 1,12 5,16 9,12 9,4 5,0'],
  1: ['6,0 6,16', '2,5 6,0 6,16', '2,5 6,0 6,16|2,16 10,16'],
  2: ['1,4 3,0 7,0 9,3 8,7 1,16 10,16', '2,3 5,0 8,2 8,6 2,15 5,14 10,16'],
  3: ['1,2 5,0 9,3 7,7 3,8 7,9 9,12 5,16 1,14', '1,0 9,0 4,7 8,9 9,13 5,16 1,14'],
  4: ['7,0 0,11 10,11|7,5 7,16', '3,0 1,9 10,9|7,4 7,16', '7,16 7,0 0,11 10,11'],
  5: ['9,0 2,0 1,7 5,6 9,9 9,13 5,16 1,14', '2,0 1,7 5,6 9,9 9,13 5,16 1,14|2,0 9,0'],
  6: ['8,0 3,5 1,11 3,16 7,16 9,12 7,8 3,9 1,11'],
  7: ['0,0 10,0 4,16', '0,0 10,0 4,16|2,8 9,8', '0,3 1,0 10,0 4,16'],
  8: ['8,2 5,0 2,3 5,7 9,11 5,16 1,12 5,7 8,3 8,2', '5,7 2,4 5,0 8,4 5,7 1,12 5,16 9,12 5,7'],
  9: ['9,4 7,0 3,1 1,5 3,8 7,7 9,4 9,16', '9,4 6,0 2,2 2,7 6,8 9,4 8,12 4,16']
};

const xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// Rải đều N điểm dọc các nét, dời về tâm, co theo cạnh dài nhất (giữ tỉ lệ để số 1 vẫn gầy).
export function chuanHoa(cacNet) {
  const dai = cacNet.map(n => n.reduce((s, p, i) => s + (i ? xa(n[i - 1], p) : 0), 0));
  const tong = dai.reduce((a, b) => a + b, 0);
  if (!tong) return null;
  const buoc = tong / (N - 1), diem = [];
  let du = buoc;
  for (const net of cacNet) {
    for (let i = 1; i < net.length; i++) {
      let a = net[i - 1];
      const b = net[i];
      let d = xa(a, b);
      while (du + d >= buoc && diem.length < N) {
        const t = (buoc - du) / d;
        a = { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) };
        diem.push(a);
        d = xa(a, b);
        du = 0;
      }
      du += d;
    }
  }
  while (diem.length < N) diem.push(cacNet.at(-1).at(-1));
  const xs = diem.map(p => p.x), ys = diem.map(p => p.y);
  const co = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) || 1;
  const cx = xs.reduce((a, b) => a + b) / N, cy = ys.reduce((a, b) => a + b) / N;
  return diem.map(p => ({ x: (p.x - cx) / co, y: (p.y - cy) / co }));
}

function ghep(a, b, dau) {
  const da = new Array(N).fill(false);
  let tong = 0;
  for (let k = 0; k < N; k++) {
    const i = (dau + k) % N;
    let gan = Infinity, j = 0;
    for (let m = 0; m < N; m++) {
      const d = da[m] ? Infinity : xa(a[i], b[m]);
      if (d < gan) { gan = d; j = m; }
    }
    da[j] = true;
    tong += gan * (1 - k / N);
  }
  return tong;
}

const khoangCach = (a, b) => Math.min(...[0, 8, 16, 24].flatMap(s => [ghep(a, b, s), ghep(b, a, s)]));
const tach = s => s.split('|').map(n => n.split(' ').map(c => { const [x, y] = c.split(',').map(Number); return { x, y }; }));
export const MAU_NET = Object.entries(MAU).flatMap(([so, ds]) => ds.map(s => ({ so, net: tach(s) })));
let khoMau;

// cacNet: [[{x,y}...]...] theo pixel. Trả về '0'–'9', hoặc null nếu mới chỉ là một chấm.
export function nhanDien(cacNet) {
  const moi = chuanHoa(cacNet);
  if (!moi) return null;
  khoMau ||= MAU_NET.map(m => ({ so: m.so, diem: chuanHoa(m.net) }));
  let tot = null, nho = Infinity;
  for (const m of khoMau) {
    const d = khoangCach(moi, m.diem);
    if (d < nho) { nho = d; tot = m.so; }
  }
  return tot;
}

// Gắn ô viết vào canvas. Nhấc tay một lát thì đọc số, gọi khiNhan(số) rồi xoá ô.
export function ganOViet(canvas, khiNhan, signal) {
  const c = canvas.getContext('2d');
  let net = [], dang = null, hen = 0;
  const xoa = () => { clearTimeout(hen); net = []; dang = null; c.clearRect(0, 0, canvas.width, canvas.height); };
  const diem = e => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height };
  };
  const ve = (a, b) => {
    c.strokeStyle = getComputedStyle(canvas).color;
    c.lineWidth = canvas.width / 28; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x + 0.01, b.y); c.stroke();
  };
  canvas.addEventListener('pointerdown', e => {
    if (dang) return;
    e.preventDefault();
    clearTimeout(hen);
    try { canvas.setPointerCapture(e.pointerId); } catch { /* không bắt được thì thôi */ }
    const p = diem(e);
    dang = { id: e.pointerId, ds: [p] };
    net.push(dang.ds);
    ve(p, p);
  }, { signal });
  canvas.addEventListener('pointermove', e => {
    if (dang?.id !== e.pointerId) return;
    const p = diem(e);
    ve(dang.ds.at(-1), p);
    dang.ds.push(p);
  }, { signal });
  const nhac = e => {
    if (dang?.id !== e.pointerId) return;
    dang = null;
    // Chờ một chút để bé kịp viết nét thứ hai (số 4, 5, 7).
    hen = setTimeout(() => {
      const so = canvas.isConnected ? nhanDien(net) : null;
      xoa();
      if (so !== null) khiNhan(so);
    }, 900);
  };
  canvas.addEventListener('pointerup', nhac, { signal });
  canvas.addEventListener('pointercancel', nhac, { signal });
  signal?.addEventListener('abort', () => clearTimeout(hen));
  return xoa;
}
