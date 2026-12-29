// Vẽ hình minh hoạ từ mô tả JSON. Không lưu HTML sẵn, nên file sao lưu không chèn được mã lạ.
import { esc } from './ui/dom.js';
import { duongDan } from './ui/hinh.js';

const svg = (w, h, than, moTa) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${moTa}" class="hinh">${than}</svg>`;
const n = x => Number(x) || 0;
const chu = (x, y, t, co = 14) => `<text x="${x}" y="${y}" font-size="${co}" text-anchor="middle">${esc(t)}</text>`;
const anh = (x, y, e, co) => `<image href="${duongDan(e)}" x="${x - co / 2}" y="${y - co / 2}" width="${co}" height="${co}"/>`;
const net = 'stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"';
const cham = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;

const VE = {
  // Sơ đồ tách – gộp như trong sách: số ở trên, hai phần ở dưới, một phần để trống.
  tachGop({ tong, a }) {
    const o = (x, y, t) => `<circle cx="${x}" cy="${y}" r="34" fill="none" ${t === null ? 'stroke="#ff8a2a" stroke-width="4" stroke-dasharray="9 7"' : 'stroke="#2f7fd1" stroke-width="4"'}/>` + chu(x, y + 12, t ?? '?', 34);
    return svg(260, 180, `<path ${net} d="M112 68 82 108M148 68l30 40"/>` + o(130, 40, n(tong)) + o(62, 138, n(a)) + o(198, 138, null), `Sơ đồ: ${n(tong)} tách thành ${n(a)} và ô trống`);
  },
  // Mỗi chục là một bó 10 ô, đơn vị là ô rời.
  chucDonVi({ chuc, donVi }) {
    const c = Math.min(n(chuc), 9), d = Math.min(n(donVi), 9);
    const o = (x, y, mau) => `<rect x="${x}" y="${y}" width="14" height="11" rx="2" fill="${mau}"/>`;
    let s = '';
    for (let i = 0; i < c; i++) for (let j = 0; j < 10; j++) s += o(8 + i * 20, 10 + j * 12, '#2f7fd1');
    for (let i = 0; i < d; i++) s += o(212 + (i % 3) * 22, 94 + Math.floor(i / 3) * 18, '#ff8a2a');
    s += `<path ${net} opacity=".25" d="M196 10v150"/>` + chu(96, 156, `${c} chục`, 18) + chu(245, 156, `${d} đơn vị`, 18);
    return svg(290, 166, s, `${c} bó chục và ${d} ô đơn vị`);
  },
  tiaSo({ dau, buoc, an }) {
    let s = `<path ${net} d="M10 40H310m-10-6 10 6-10 6"/>`;
    for (let i = 0; i < 6; i++) {
      const x = 30 + i * 50;
      s += `<path ${net} d="M${x} 33v14"/>` + chu(x, 68, i === n(an) ? '?' : n(dau) + i * n(buoc));
    }
    return svg(320, 80, s, 'Tia số');
  },
  cham({ n: tong }) {
    let s = '';
    const so = Math.min(n(tong), 80), khung = Math.ceil(so / 10);
    for (let k = 0; k < khung; k++) {
      const x = (k % 4) * 80 + 5, y = Math.floor(k / 4) * 45 + 5;
      s += `<rect x="${x}" y="${y}" width="70" height="35" rx="6" fill="none" stroke="currentColor" opacity=".3"/>`;
      for (let i = 0; i < Math.min(10, so - k * 10); i++) s += cham(x + 9 + (i % 5) * 13, y + 11 + Math.floor(i / 5) * 13);
    }
    return svg(325, Math.ceil(khung / 4) * 45 + 5, s, 'Các chấm xếp trong khung');
  },
  duong({ kieu }) {
    const s = {
      diem: cham(100, 50, 6) + chu(100, 35, 'A'),
      doan: `<path ${net} d="M30 60L170 40"/>${cham(30, 60)}${cham(170, 40)}`,
      cong: `<path ${net} d="M20 70Q70 0 110 50T180 40"/>`,
      thang: `<path ${net} d="M5 70L195 30M16 60 5 70l15 3M180 27l15 3-11 10"/>`,
      gapKhuc: `<path ${net} d="M20 70L70 25L120 65L180 30"/>${cham(20, 70)}${cham(70, 25)}${cham(120, 65)}${cham(180, 30)}`
    }[kieu] || '';
    return svg(200, 90, s, 'Hình cần nhận biết');
  },
  baDiem({ thang, doc }) {
    const d = n(doc), yb = 60 + (thang ? 0 : -35);
    return svg(240, 120,
      cham(30, 60 - d) + chu(30, 45 - d, 'A') + cham(120, yb) + chu(120, yb - 14, 'B') + cham(210, 60 + d) + chu(210, 45 + d, 'C'),
      'Ba điểm A, B, C');
  },
  daGiac({ n: canh, lech = [] }) {
    const [a, b, c, d] = lech.map(n);
    const s = n(canh) === 0 ? `<circle cx="80" cy="60" r="48" ${net}/>`
      : n(canh) === 3 ? `<path ${net} d="M${80 + a - 12} 10L${140 - b} ${110 - c}L${15 + d} 105Z"/>`
      : `<path ${net} d="M${20 + a} ${12 + b}L${145 - c} ${10 + d}L${150 - a} ${105 - b}L${10 + c} ${110 - d}Z"/>`;
    return svg(160, 120, s, 'Hình phẳng');
  },
  hinh1({ kieu }) {
    const s = {
      vuong: `<path ${net} d="M35 15h90v90h-90Z"/>`,
      chuNhat: `<path ${net} d="M15 30h130v60H15Z"/>`,
      tron: `<circle cx="80" cy="60" r="48" ${net}/>`,
      tamGiac: `<path ${net} d="M80 12 140 105H20Z"/>`
    }[kieu] || '';
    return svg(160, 120, s, 'Hình phẳng');
  },
  bangGiay({ a, b }) {
    const thanh = (y, dai, mau) => `<rect x="20" y="${y}" width="${Math.min(n(dai), 10) * 28}" height="28" rx="6" fill="${mau}"/>`;
    return svg(320, 90, thanh(10, a, '#7b61ff') + thanh(52, b, '#f26b21'), 'Băng tím và băng cam');
  },
  thuoc({ dai }) {
    let s = `<rect x="20" y="12" width="${Math.min(n(dai), 12) * 24}" height="22" rx="4" fill="#f26b21"/><path ${net} d="M20 45H308"/>`;
    for (let i = 0; i <= 12; i++) s += `<path ${net} d="M${20 + i * 24} 45v10"/>` + chu(20 + i * 24, 72, i, 13);
    return svg(325, 80, s, 'Băng giấy đặt trên thước');
  },
  khoi({ kieu }) {
    if (kieu === 'lapPhuong' || kieu === 'hop') {
      const w = kieu === 'hop' ? 100 : 62, h = kieu === 'hop' ? 45 : 62;
      return svg(160, 125, `<path ${net} d="M20 ${105 - h}h${w}v${h}h-${w}ZM20 ${105 - h}l30 -28h${w}l-30 28M${20 + w} 105l30 -28v-${h}"/>`, 'Hình khối');
    }
    const s = kieu === 'tru'
      ? `<path ${net} d="M45 25v75c0 20 70 20 70 0V25"/><ellipse cx="80" cy="25" rx="35" ry="14" ${net}/>`
      : `<circle cx="80" cy="62" r="48" ${net}/><ellipse cx="80" cy="62" rx="48" ry="16" ${net} opacity=".4"/>`;
    return svg(160, 125, s, 'Hình khối');
  },
  gapKhuc({ canh = [] }) {
    const p = [[20, 90], [100, 25], [190, 85], [290, 30]];
    let s = `<path ${net} d="M${p.join('L')}"/>` + p.map(([x, y]) => cham(x, y)).join('');
    canh.slice(0, 3).forEach((c, i) => {
      s += chu((p[i][0] + p[i + 1][0]) / 2 + (i === 1 ? 14 : -14), (p[i][1] + p[i + 1][1]) / 2 - 4, `${n(c)} cm`, 15);
    });
    return svg(310, 105, s, 'Đường gấp khúc ghi độ dài từng đoạn');
  },
  can({ trai, phai, traiNang }) {
    const yt = traiNang ? 85 : 45, yp = traiNang ? 45 : 85;
    return svg(320, 135,
      `<path ${net} d="M70 ${yt}L250 ${yp}M160 65v55M130 122h60M40 ${yt}h60M220 ${yp}h60"/>` +
      chu(70, yt - 10, trai) + chu(250, yp - 10, phai), 'Cân thăng bằng nghiêng về một bên');
  },
  lich({ thang, lech, soNgay }) {
    let s = chu(161, 18, `Tháng ${n(thang)}`, 16);
    ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach((t, i) => (s += `<g font-weight="bold">${chu(23 + i * 46, 42, t)}</g>`));
    for (let d = 1; d <= Math.min(n(soNgay), 31); d++) {
      const o = n(lech) + d - 1;
      s += chu(23 + (o % 7) * 46, 66 + Math.floor(o / 7) * 23, d);
    }
    return svg(322, 190, s, 'Tờ lịch tháng');
  },
  dongHo({ gio, phut }) {
    let s = `<circle cx="100" cy="100" r="94" ${net}/>`;
    for (let i = 1; i <= 12; i++) {
      const a = (i * Math.PI) / 6;
      s += chu((100 + 76 * Math.sin(a)).toFixed(1), (106 - 76 * Math.cos(a)).toFixed(1), i, 17);
    }
    const kim = (vong, dai, rong) => {
      const a = vong * 2 * Math.PI;
      return `<line x1="100" y1="100" x2="${(100 + dai * Math.sin(a)).toFixed(1)}" y2="${(100 - dai * Math.cos(a)).toFixed(1)}" stroke="currentColor" stroke-width="${rong}" stroke-linecap="round"/>`;
    };
    s += kim((n(gio) + n(phut) / 60) / 12, 42, 7) + kim(n(phut) / 60, 64, 3.5) + cham(100, 100);
    return svg(200, 200, s, 'Đồng hồ kim');
  },
  tien({ to = [] }) {
    let s = '';
    to.slice(0, 4).forEach((v, i) => {
      const x = (i % 2) * 155 + 5, y = Math.floor(i / 2) * 70 + 5;
      s += `<rect x="${x}" y="${y}" width="145" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>` +
        chu(x + 72, y + 38, `${n(v)} đồng`, 20);
    });
    return svg(310, Math.ceil(to.length / 2) * 70 + 5, s, 'Các tờ tiền (hình vẽ đơn giản)');
  },
  nhom({ ds = [] }) {
    const s = ds.slice(0, 20).map((e, i) => anh(25 + (i % 5) * 50, 25 + Math.floor(i / 5) * 42, e, 36)).join('');
    return svg(250, Math.ceil(ds.length / 5) * 42 + 8, s, 'Nhóm đồ vật cần đếm');
  },
  bieuDo({ hang = [] }) {
    const s = hang.slice(0, 4).map((h, i) =>
      chu(30, 30 + i * 40, h.ten, 15) + Array.from({ length: Math.min(n(h.so), 8) }, (_, j) => anh(80 + j * 30, 24 + i * 40, '🌼', 28)).join('')
    ).join('');
    return svg(320, hang.length * 40 + 10, s, 'Biểu đồ tranh: ' + esc(hang.map(h => `${h.ten} ${n(h.so)} bông`).join(', ')));
  },
  phanSo({ tu, mau }) {
    const m = Math.min(Math.max(n(mau), 1), 12), w = 280 / m;
    const s = Array.from({ length: m }, (_, i) => `<rect x="${(10 + i * w).toFixed(1)}" y="10" width="${w.toFixed(1)}" height="60" fill="${i < n(tu) ? '#7b61ff' : 'none'}" stroke="currentColor" stroke-width="3"/>`).join('');
    return svg(300, 80, s, 'Hình chia thành các phần bằng nhau');
  },
  goc({ soDo }) {
    const a = (n(soDo) * Math.PI) / 180;
    const x = (130 + 90 * Math.cos(a)).toFixed(1), y = (110 - 90 * Math.sin(a)).toFixed(1);
    const dauGoc = n(soDo) === 90 ? '<path d="M130 92h18v18" fill="none" stroke="currentColor" stroke-width="2"/>' : '';
    return svg(260, 125, `<path ${net} d="M230 110H130L${x} ${y}"/>${cham(130, 110)}${dauGoc}`, 'Một góc');
  },
  cot({ ten = [], gia = [] }) {
    const max = Math.max(1, ...gia.map(n));
    const s = gia.slice(0, 4).map((v, i) => {
      const h = Math.round((n(v) / max) * 100), x = 25 + i * 75;
      return `<rect x="${x}" y="${125 - h}" width="45" height="${h}" rx="6" fill="#7b61ff"/>` + chu(x + 22, 119 - h, n(v), 15) + chu(x + 22, 145, ten[i], 13);
    }).join('');
    return svg(320, 152, `<path ${net} d="M10 126H310"/>${s}`, 'Biểu đồ cột: ' + esc(gia.map((v, i) => `${ten[i]} ${n(v)}`).join(', ')));
  },
  quat({ ten = [], gia = [] }) {
    const MAU = ['#7b61ff', '#ffb547', '#1fb89a', '#ff6b8b'];
    let goc = -Math.PI / 2, s = '';
    const diem = a => `${(80 + 70 * Math.cos(a)).toFixed(1)} ${(80 + 70 * Math.sin(a)).toFixed(1)}`;
    gia.slice(0, 4).forEach((v, i) => {
      const sau = goc + (n(v) / 100) * 2 * Math.PI;
      s += `<path d="M80 80L${diem(goc)}A70 70 0 ${n(v) > 50 ? 1 : 0} 1 ${diem(sau)}Z" fill="${MAU[i]}"/>`;
      s += `<rect x="170" y="${30 + i * 28}" width="14" height="14" rx="3" fill="${MAU[i]}"/><text x="190" y="${42 + i * 28}" font-size="14">${esc(ten[i])}: ${n(v)}%</text>`;
      goc = sau;
    });
    return svg(320, 160, s, 'Biểu đồ quạt tròn: ' + esc(gia.map((v, i) => `${ten[i]} ${n(v)}%`).join(', ')));
  },
  hopBong({ bong = [] }) {
    const s = `<rect x="5" y="5" width="${bong.length * 45 + 15}" height="60" rx="10" ${net}/>` +
      bong.slice(0, 7).map((m, i) => {
        const do_ = m === 'đỏ';
        return `<circle cx="${35 + i * 45}" cy="35" r="18" fill="${do_ ? '#d64545' : '#2f7fd1'}"/>` +
          `<g fill="#fff">${chu(35 + i * 45, 40, do_ ? 'đỏ' : 'xanh', 12)}</g>`;
      }).join('');
    return svg(bong.length * 45 + 25, 70, s, 'Hộp đựng bóng: ' + esc(bong.join(', ')));
  }
};

export function veHinh(hinh) {
  return hinh && Object.hasOwn(VE, hinh.loai) ? VE[hinh.loai](hinh) : '';
}
