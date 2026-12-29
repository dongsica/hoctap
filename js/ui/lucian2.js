// Thành phần Lucian UX/UI Prompt chuyển thành hàm: accordion #044, ô nhập #025, thông báo #435,
// hộp xác nhận #436, từng bước #042, hướng dẫn chiếu sáng #197, thẻ kêu gọi #425.
// MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/
import { esc } from './dom.js';

const giamChuyenDong = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let dem = 0;

// Lucian UX/UI Prompt #044 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#044
export const accordion = muc => `<div class="ux u044">${muc.map((m, i) => `
  <div class="u044-it ${m.mo ? 'open' : ''}" ${m.thuoc || ''}>
    <button class="u044-q" type="button" aria-expanded="${!!m.mo}"><span class="u044-n">${String(i + 1).padStart(2, '0')}</span><span class="u044-t">${m.hoi}</span><span class="u044-pm" aria-hidden="true"></span></button>
    <div class="u044-body" role="region"><div><div class="u044-a">${m.dap}</div></div></div>
  </div>`).join('')}</div>`;

export function ganAccordion(root, khiMo) {
  const items = [...root.querySelectorAll('.u044-it')];
  const qs = items.map(it => it.querySelector('.u044-q'));
  const uid = 'u044-' + ++dem;
  const set = (it, mo) => {
    it.classList.toggle('open', mo);
    it.querySelector('.u044-q').setAttribute('aria-expanded', String(mo));
    // Phần đang đóng không cho bàn phím đi vào.
    it.querySelector('.u044-body').inert = !mo;
    if (mo && khiMo) khiMo(it);
  };
  items.forEach((it, i) => {
    const q = qs[i], body = it.querySelector('.u044-body');
    q.id = `${uid}-q${i}`;
    body.id = `${uid}-a${i}`;
    q.setAttribute('aria-controls', body.id);
    body.setAttribute('aria-labelledby', q.id);
    body.inert = !it.classList.contains('open');
    q.onclick = () => {
      const mo = !it.classList.contains('open');
      items.forEach(o => { if (o !== it) set(o, false); });
      set(it, mo);
    };
    q.onkeydown = e => {
      const n = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: qs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      qs[(n + qs.length) % qs.length].focus();
    };
  });
}

// Lucian UX/UI Prompt #025 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#025
export const oNhap = (ten, nhan, thuoc = '') => `<div class="ux u025-f">
  <div class="u025-box">
    <input class="u025-in" type="text" name="${ten}" id="f-${ten}" ${thuoc}>
    <span class="u025-line" aria-hidden="true"><i class="l"></i><i class="g"></i><i class="r"></i></span>
    <label class="u025-lab" for="f-${ten}">${esc(nhan)}</label>
  </div></div>`;

export function ganONhap(root) {
  for (const f of root.querySelectorAll('.u025-f')) {
    const input = f.querySelector('.u025-in'), lab = f.querySelector('.u025-lab');
    const nang = () => {
      const len = document.activeElement === input || input.value.length > 0;
      f.classList.toggle('is-up', len);
      f.querySelector('.u025-line').style.setProperty('--gap', len ? (lab.offsetWidth * 0.8 + 2) + 'px' : '0px');
    };
    input.addEventListener('focus', () => { f.classList.add('is-focus'); nang(); });
    input.addEventListener('blur', () => { f.classList.remove('is-focus'); nang(); });
    input.addEventListener('input', nang);
    nang();
  }
}

// Lucian UX/UI Prompt #435 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#435
const toasts = [];
let moRong = false;

function khayToast() {
  let k = document.querySelector('.u435');
  if (k) return k.firstElementChild;
  k = document.createElement('div');
  k.className = 'ux u435';
  k.innerHTML = '<section class="u435-rg" aria-label="Thông báo"></section>';
  document.body.appendChild(k);
  const rg = k.firstElementChild;
  const doi = mo => {
    if (moRong === mo) return;
    moRong = mo;
    rg.classList.toggle('is-paused', mo);
    for (const t of toasts) {
      if (mo) { clearTimeout(t.tm); t.left = Math.max(500, t.left - (Date.now() - t.t0)); } else henGio(t);
    }
    xep();
  };
  rg.onpointerenter = () => doi(true);
  rg.onpointerleave = () => { if (!rg.contains(document.activeElement)) doi(false); };
  rg.addEventListener('focusin', () => doi(true));
  rg.addEventListener('focusout', e => { if (!rg.contains(e.relatedTarget)) doi(false); });
  return rg;
}

function xep() {
  const n = toasts.length;
  toasts.forEach((t, k) => {
    const i = n - 1 - k;
    t.el.style.setProperty('--y', (moRong ? -i * 64 : -i * 11) + 'px');
    t.el.style.setProperty('--s', (moRong ? 1 : 1 - i * 0.055).toFixed(3));
    t.el.style.zIndex = String(20 - i);
    t.el.classList.toggle('is-back', !moRong && i > 0);
  });
  const rg = document.querySelector('.u435-rg');
  if (rg) rg.style.height = (moRong && n > 1 ? n * 56 + (n - 1) * 8 : n ? 76 : 0) + 'px';
}

function henGio(t) {
  clearTimeout(t.tm);
  t.t0 = Date.now();
  if (!moRong) t.tm = setTimeout(() => dong(t), t.left);
}

function dong(t) {
  const i = toasts.indexOf(t);
  if (i < 0) return;
  toasts.splice(i, 1);
  clearTimeout(t.tm);
  if (!toasts.length) moRong = false;
  t.el.style.pointerEvents = 'none';
  if (giamChuyenDong() || !t.el.animate) t.el.remove();
  else t.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }).onfinish = () => t.el.remove();
  xep();
}

export function thongBao(chu, hoanTac) {
  const rg = khayToast();
  const el = document.createElement('div');
  el.className = 'u435-t is-in';
  el.setAttribute('role', 'status');
  el.innerHTML = `<span class="u435-ic" aria-hidden="true"><span class="ok"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9"/></svg></span></span>
    <span class="u435-tx"><b>${esc(chu)}</b></span>${hoanTac ? '<button type="button" class="u435-un">Hoàn tác</button>' : ''}
    <button type="button" class="u435-x" aria-label="Đóng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <span class="u435-pb" aria-hidden="true"><i style="animation-duration:4500ms"></i></span>`;
  const t = { el, left: 4500 };
  el.querySelector('.u435-x').onclick = () => dong(t);
  if (hoanTac) el.querySelector('.u435-un').onclick = () => { dong(t); hoanTac(); };
  toasts.push(t);
  while (toasts.length > 3) dong(toasts[0]);
  if (!giamChuyenDong()) {
    el.style.setProperty('--y', '84px');
    el.style.setProperty('--o', '0');
    el.style.transition = 'none';
  }
  rg.appendChild(el);
  void el.offsetWidth;
  el.style.transition = '';
  el.style.setProperty('--o', '1');
  henGio(t);
  xep();
}

// Lucian UX/UI Prompt #436 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#436
const THUNG = `<svg viewBox="0 0 32 32"><defs><clipPath id="u436c"><rect x="-10" y="-30" width="52" height="40.5"/></clipPath></defs>
  <g clip-path="url(#u436c)"><g class="doc"><path d="M12.5 -1.5h5l3 3v8h-8z"/><path d="M14.5 3.5h3.5M14.5 6h3.5" stroke-width="1.2"/></g></g>
  <g class="lid"><path d="M5.5 9.5h21"/><path d="M12.5 9V7a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 19.5 7v2"/></g>
  <g class="bd"><path d="M8 10.5l1.3 14.6a2.4 2.4 0 0 0 2.4 2.2h8.6a2.4 2.4 0 0 0 2.4-2.2L24 10.5"/><path d="M13.5 15v7.5M18.5 15v7.5"/></g></svg>`;

// Trả về true nếu người dùng đồng ý.
export function xacNhan({ tieuDe, noiDung, nut }) {
  return new Promise(xong => {
    const truoc = document.activeElement;
    const k = document.createElement('div');
    k.className = 'ux u436 is-pre';
    k.innerHTML = `<div class="u436-d" role="alertdialog" aria-modal="true" aria-labelledby="u436t" aria-describedby="u436p" tabindex="-1">
      <div class="u436-ic" aria-hidden="true">${THUNG}</div><h3 id="u436t">${esc(tieuDe)}</h3><p id="u436p">${esc(noiDung)}</p>
      <div class="u436-bs"><button type="button" class="u436-no">Thôi</button><button type="button" class="u436-ok">${esc(nut)}</button></div></div>`;
    document.body.appendChild(k);
    void k.offsetWidth;
    k.classList.remove('is-pre');
    const no = k.querySelector('.u436-no'), ok = k.querySelector('.u436-ok');
    let ban = false;
    const ra = kq => {
      k.classList.add('is-gone');
      setTimeout(() => { k.remove(); truoc?.focus?.({ preventScroll: true }); xong(kq); }, giamChuyenDong() ? 50 : 330);
    };
    no.onclick = () => { if (!ban) { ban = true; ra(false); } };
    ok.onclick = () => {
      if (ban) return;
      ban = true;
      k.classList.add('is-del');
      setTimeout(() => ra(true), giamChuyenDong() ? 100 : 1250);
    };
    k.onkeydown = e => {
      if (e.key === 'Escape') { e.preventDefault(); no.click(); }
      if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === no ? ok : no).focus(); }
    };
    no.focus({ preventScroll: true });
  });
}

// Lucian UX/UI Prompt #042 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#042
export const buocThang = (ten, noiDung) => `<div class="ux u042">
  <ol class="u042-steps" aria-label="Các bước"><li class="u042-line" aria-hidden="true"><i></i></li>
    ${ten.map((t, i) => `<li class="u042-st"><button class="u042-dot" type="button" tabindex="-1"><span>${i + 1}</span><svg viewBox="0 0 16 16"><path d="M3.5 8.4l3 3 6-6.4"/></svg></button><small>${t}</small></li>`).join('')}
  </ol>
  <div class="u042-view" aria-live="polite">${noiDung.map(n => `<section class="u042-pane">${n}</section>`).join('')}</div>
  <div class="u042-foot"><button class="u042-b u042-prev" type="button">Quay lại</button><button class="u042-b u042-next" type="button">Tiếp</button></div>
</div>`;

export function ganBuoc(root, { chuCuoi, khiXong }) {
  const sts = [...root.querySelectorAll('.u042-st')], panes = [...root.querySelectorAll('.u042-pane')];
  const line = root.querySelector('.u042-line');
  const prev = root.querySelector('.u042-prev'), next = root.querySelector('.u042-next');
  const cuoi = panes.length - 1;
  let cur = -1;
  function go(i) {
    if (i < 0 || i > cuoi || i === cur) return;
    const dir = i > cur ? 1 : -1;
    panes.forEach((p, k) => {
      p.classList.toggle('on', k === i);
      p.inert = k !== i;
      p.style.opacity = k === i ? '1' : '0';
      p.style.transform = k === i ? 'none' : `translateX(${k < i ? -40 : 40}%)`;
      if (k === i && cur >= 0) {
        p.style.transition = 'none';
        p.style.transform = `translateX(${dir * 40}%)`;
        p.style.opacity = '0';
        void p.offsetWidth;
        p.style.transition = '';
        p.style.transform = 'none';
        p.style.opacity = '1';
      }
    });
    cur = i;
    sts.forEach((s, k) => {
      s.classList.toggle('done', k < i);
      s.classList.toggle('cur', k === i);
      const d = s.querySelector('.u042-dot');
      d.tabIndex = k < i ? 0 : -1;
      d.setAttribute('aria-label', `Bước ${k + 1}, ${s.querySelector('small').textContent}`);
      if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
    });
    line.style.setProperty('--p', (i / cuoi).toFixed(3));
    prev.setAttribute('aria-disabled', String(i === 0));
    root.classList.toggle('is-last', i === cuoi);
    next.textContent = i === cuoi ? chuCuoi : 'Tiếp';
  }
  next.onclick = () => (cur === cuoi ? khiXong() : go(cur + 1));
  prev.onclick = () => go(cur - 1);
  sts.forEach((s, k) => (s.querySelector('.u042-dot').onclick = () => { if (k < cur) go(k); }));
  go(0);
}

// Lucian UX/UI Prompt #197 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#197
export function dongHuongDan() {
  document.querySelector('.u197')?.remove();
}

// buoc: [[bộ chọn, tiêu đề, lời giải thích]]. Phủ cả màn hình, khoét lỗ quanh phần đang chỉ.
export function huongDan(buoc, khiXong) {
  dongHuongDan();
  const hienThi = sel => [...document.querySelectorAll(sel)].find(e => e.offsetWidth && e.getClientRects().length);
  const ds = buoc.filter(b => hienThi(b[0]));
  if (!ds.length) return;
  const root = document.createElement('div');
  root.className = 'ux u197';
  root.innerHTML = `<svg class="u197-ov" aria-hidden="true"><path fill-rule="evenodd"/></svg><i class="u197-ring" aria-hidden="true"></i>
    <div class="u197-tip" role="dialog" aria-modal="true" aria-label="Hướng dẫn"><button class="u197-x" type="button">Bỏ qua</button><div class="ct"><small></small><b></b><p></p></div>
    <div class="u197-tf"><span class="u197-dots" aria-hidden="true">${ds.map(() => '<i></i>').join('')}</span><button class="u197-pv" type="button">Lùi</button><button class="u197-nx" type="button"></button></div></div>`;
  document.body.appendChild(root);
  const ov = root.querySelector('.u197-ov path'), ring = root.querySelector('.u197-ring'), tip = root.querySelector('.u197-tip');
  const nx = root.querySelector('.u197-nx'), pv = root.querySelector('.u197-pv'), ct = root.querySelector('.ct');
  const PAD = 6;
  let cur = 0, hole = null, anim = 0;

  const khung = el => {
    const r = el.getBoundingClientRect();
    return { x: r.left - PAD, y: r.top - PAD, w: r.width + PAD * 2, h: r.height + PAD * 2 };
  };
  const hinh = h => {
    const r = Math.min(18, h.h / 2, h.w / 2), { x, y, w, h: c } = h;
    return `M0 0H${innerWidth}V${innerHeight}H0Z M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + c - r}Q${x + w} ${y + c} ${x + w - r} ${y + c}H${x + r}Q${x} ${y + c} ${x} ${y + c - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  };
  const ve = h => {
    ov.setAttribute('d', hinh(h));
    ring.style.transform = `translate(${h.x}px,${h.y}px)`;
    ring.style.width = h.w + 'px';
    ring.style.height = h.h + 'px';
    ring.style.borderRadius = Math.min(18, h.h / 2) + 'px';
  };
  function dich(to) {
    cancelAnimationFrame(anim);
    const from = hole || { x: to.x + to.w / 2, y: to.y + to.h / 2, w: 0, h: 0 }, t0 = performance.now();
    (function f(now) {
      const k = giamChuyenDong() ? 1 : Math.max(0, Math.min(1, (now - t0) / 520)), c = 1.4, e = 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2;
      hole = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: Math.max(0, from.w + (to.w - from.w) * e), h: Math.max(0, from.h + (to.h - from.h) * e) };
      ve(hole);
      if (k < 1) anim = requestAnimationFrame(f);
    })(t0);
  }
  function datLoi(t) {
    const rong = Math.min(280, innerWidth - 20);
    tip.style.width = rong + 'px';
    const cao = tip.offsetHeight;
    const duoi = t.y + t.h + 12 + cao <= innerHeight - 8;
    const tren = !duoi && t.y - 12 - cao >= 8;
    tip.classList.toggle('dn', duoi);
    tip.classList.toggle('up', tren);
    const left = Math.max(10, Math.min(innerWidth - rong - 10, t.x + t.w / 2 - rong / 2));
    const top = duoi ? t.y + t.h + 12 : tren ? t.y - 12 - cao : innerHeight - cao - 10;
    tip.style.setProperty('--ax', Math.max(18, Math.min(rong - 18, t.x + t.w / 2 - left)) + 'px');
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }
  function go(i) {
    cur = i;
    const [sel, ten, loi] = ds[i];
    const el = hienThi(sel);
    el.scrollIntoView({ block: 'center', inline: 'nearest' });
    const t = khung(el);
    ct.querySelector('small').textContent = `${i + 1} / ${ds.length}`;
    ct.querySelector('b').textContent = ten;
    ct.querySelector('p').textContent = loi;
    nx.textContent = i === ds.length - 1 ? 'Xong' : 'Tiếp';
    pv.hidden = i === 0;
    root.querySelectorAll('.u197-dots i').forEach((d, k) => d.classList.toggle('on', k === i));
    dich(t);
    datLoi(t);
    nx.focus({ preventScroll: true });
  }
  const het = () => {
    cancelAnimationFrame(anim);
    removeEventListener('resize', lai);
    root.remove();
    window.scrollTo(0, 0);
    khiXong?.();
  };
  const lai = () => { if (root.isConnected) { hole = null; go(cur); } else removeEventListener('resize', lai); };
  addEventListener('resize', lai);
  nx.onclick = () => (cur < ds.length - 1 ? go(cur + 1) : het());
  pv.onclick = () => { if (cur > 0) go(cur - 1); };
  root.querySelector('.u197-x').onclick = het;
  root.onkeydown = e => {
    if (e.key === 'Escape') { e.preventDefault(); het(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); nx.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); pv.click(); }
    // Giữ bàn phím trong khung hướng dẫn.
    if (e.key === 'Tab') {
      const nut = [...tip.querySelectorAll('button:not([hidden])')];
      e.preventDefault();
      nut[(nut.indexOf(document.activeElement) + (e.shiftKey ? nut.length - 1 : 1)) % nut.length].focus();
    }
  };
  root.classList.add('is-tour');
  go(0);
}

// Lucian UX/UI Prompt #425 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#425
export const theGoi = (tieuDe, nut) => `<div class="ux u425"><section class="u425-cd">
  <i class="b b1" aria-hidden="true"></i><i class="b b2" aria-hidden="true"></i><span class="u425-gl" aria-hidden="true"></span>
  <h1>${tieuDe}</h1>
  <button class="u425-go" type="button">${nut}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6.5 3l3 3-3 3"/></svg></button>
</section></div>`;

export function ganTheGoi(root, khiBam) {
  const cd = root.querySelector('.u425-cd');
  cd.onpointermove = e => {
    const r = cd.getBoundingClientRect();
    cd.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    cd.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  };
  cd.querySelector('.u425-go').onclick = khiBam;
}
