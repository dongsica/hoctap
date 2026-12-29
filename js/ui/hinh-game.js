// Icon kiểu game tự vẽ bằng SVG: khối màu đậm, có mảng tối ở đáy và vệt bóng ở trên.
const S = d => `<svg class="ig" viewBox="0 0 64 64" aria-hidden="true">${d}</svg>`;
const bong = (x, y, rx = 9, ry = 4) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" transform="rotate(-28 ${x} ${y})"/>`;

export const IG = {
  nha: S(`<path d="M10 30v24a5 5 0 0 0 5 5h34a5 5 0 0 0 5-5V30L32 12z" fill="#ffd45c"/><path d="M10 50v4a5 5 0 0 0 5 5h34a5 5 0 0 0 5-5v-4z" fill="#eca92a"/>
    <path d="M4 31 28 9a6 6 0 0 1 8 0l24 22a4 4 0 0 1-5 6L32 18 9 37a4 4 0 0 1-5-6z" fill="#ff6b5e"/><path d="M25 59V44a7 7 0 0 1 14 0v15z" fill="#8a4b2b"/><circle cx="36" cy="48" r="1.8" fill="#ffd45c"/>${bong(19, 24, 8, 3)}`),
  toan: S(`<rect x="7" y="9" width="50" height="50" rx="14" fill="#c2530f"/><rect x="7" y="5" width="50" height="50" rx="14" fill="#ff8a2a"/>
    <g stroke="#fff" stroke-width="5.5" stroke-linecap="round"><path d="M20 13v14M13 20h14"/><path d="M38 20h13"/><path d="m15 35 10 10M25 35 15 45"/><path d="M38 37h13M38 45h13"/></g>${bong(17, 11, 7, 3)}`),
  tiengViet: S(`<path d="M4 16c10-6 21-5 28 2 7-7 18-8 28-2v38c-10-5-21-4-28 3-7-7-18-8-28-3z" fill="#0c8a62"/>
    <path d="M8 14c9-4 18-3 24 3v34c-6-5-15-6-24-3z" fill="#fff"/><path d="M56 14c-9-4-18-3-24 3v34c6-5 15-6 24-3z" fill="#e8f6ef"/>
    <g stroke="#19b384" stroke-width="3" stroke-linecap="round"><path d="M14 23c4-1 8 0 11 2M14 31c4-1 8 0 11 2M14 39c4-1 8 0 11 2M50 23c-4-1-8 0-11 2M50 31c-4-1-8 0-11 2"/></g>${bong(17, 18, 7, 2.5)}`),
  tiengAnh: S(`<path d="M8 13a9 9 0 0 1 9-9h30a9 9 0 0 1 9 9v24a9 9 0 0 1-9 9H30L14 60V46a9 9 0 0 1-6-9z" fill="#1f63c9"/>
    <path d="M8 13a9 9 0 0 1 9-9h30a9 9 0 0 1 9 9v19a9 9 0 0 1-9 9H28L14 53V41a9 9 0 0 1-6-9z" fill="#3f8ef5"/>
    <path d="m21 33 11-22 11 22M25 26h14" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>${bong(16, 10, 7, 3)}`),
  qua: S(`<rect x="9" y="28" width="46" height="31" rx="6" fill="#d9367a"/><rect x="5" y="18" width="54" height="15" rx="5" fill="#ff5c9d"/>
    <path d="M27 18h10v41H27z" fill="#ffd45c"/><path d="M32 18C22 2 8 9 15 17c3 3 10 2 17 1zm0 0C42 2 56 9 49 17c-3 3-10 2-17 1z" fill="#ffc22e"/>${bong(15, 23, 7, 2.5)}`),
  choi: S('<path d="M20 12v40a4 4 0 0 0 6 3.4l31-20a4 4 0 0 0 0-6.8l-31-20a4 4 0 0 0-6 3.4z" fill="#fff"/>'),
  sao: S(`<path d="m32 4 8 17 19 2.5-14 13 3.5 19L32 46l-16.500 9.500L19 36.500 5 23.500 24 21z" fill="#ffc21f" stroke="#d98a00" stroke-width="3" stroke-linejoin="round"/>${bong(27, 22, 7, 3)}`),
  ruong: S(`<rect x="6" y="28" width="52" height="29" rx="5" fill="#a8622c"/><path d="M6 30v-6C6 14 18 8 32 8s26 6 26 16v6z" fill="#c9803b"/><path d="M6 28h52v7H6z" fill="#ffc22e"/><rect x="26" y="26" width="12" height="15" rx="3" fill="#ffd45c" stroke="#b7791f" stroke-width="2"/><circle cx="32" cy="33" r="2.500" fill="#7a4a10"/>${bong(18, 17, 9, 3.5)}`),
  xong: S('<circle cx="32" cy="34" r="26" fill="#0b7a55"/><circle cx="32" cy="30" r="26" fill="#1fc48a"/><path d="m20 31 9 9 16-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'),
  chua: S('<circle cx="32" cy="34" r="26" fill="#d5d0c6"/><circle cx="32" cy="30" r="26" fill="#f1eee8"/>'),
  them: S('<circle cx="32" cy="32" r="28" fill="rgba(255,255,255,.2)"/><path d="M32 18v28M18 32h28" stroke="#fff" stroke-width="7" stroke-linecap="round"/>')
};
