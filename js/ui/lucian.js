// Phần script của các thành phần Lucian, chuyển thành hàm để dùng lại.

// Lucian UX/UI Prompt #416 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#416
export const thanhTab = (id, ten, muc) => `<div class="u416" id="${id}"><div class="u416-tl" role="tablist" aria-label="${ten}"><span class="u416-th" aria-hidden="true"></span>${muc.map(m => `<button type="button" class="u416-tab" role="tab">${m}</button>`).join('')}</div></div>`;

export function tabs(root, chon, onDoi) {
  const tl = root.querySelector('.u416-tl'), th = root.querySelector('.u416-th');
  const ds = [...root.querySelectorAll('.u416-tab')];
  let cur = chon;
  function thumb(dir) {
    const t = ds[cur];
    th.style.setProperty('--tl', dir > 0 ? '.62s' : '.38s');
    th.style.setProperty('--tr', dir > 0 ? '.38s' : '.62s');
    th.style.setProperty('--l', t.offsetLeft + 'px');
    th.style.setProperty('--r', tl.clientWidth - t.offsetLeft - t.offsetWidth + 'px');
  }
  function select(i, focus) {
    const d = i > cur ? 1 : -1, doi = i !== cur;
    cur = i;
    ds.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    thumb(d);
    if (focus) ds[i].focus({ preventScroll: true });
    if (doi) onDoi(i);
  }
  ds.forEach((t, i) => {
    t.onclick = () => select(i);
    t.tabIndex = i === cur ? 0 : -1;
    t.setAttribute('aria-selected', String(i === cur));
  });
  tl.onkeydown = e => {
    const n = ds.length, den = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: n - 1 }[e.key];
    if (den === undefined) return;
    e.preventDefault();
    select((den + n) % n, true);
  };
  th.style.transition = 'none';
  thumb(1);
  void th.offsetWidth;
  th.style.transition = '';
}

// Lucian UX/UI Prompt #093 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#093
// Pháo giấy bật lên rồi rơi theo trọng lực; rơi hết thì dừng.
export function phaoGiay(cv) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const mau = ['#22C3A6', '#10B981', '#FFB547', '#FF6B8B', '#7B61FF', '#3D8BFF'];
  const dpr = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  cv.width = W * dpr;
  cv.height = H * dpr;
  const c = cv.getContext('2d');
  const ps = Array.from({ length: 120 }, (_, i) => {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, v = 420 + Math.random() * 500;
    return { x: W / 2 + (Math.random() - 0.5) * 40, y: H * 0.45, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: (Math.random() - 0.5) * 14, w: 6 + Math.random() * 6, h: 9 + Math.random() * 7, col: mau[i % mau.length], t: 0, life: 1.6 + Math.random() * 0.9 };
  });
  let last = performance.now();
  (function f(now) {
    if (!cv.isConnected) return;
    const dt = Math.min(0.033, Math.max(0, (now - last) / 1000));
    let song = 0;
    last = now;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    for (const p of ps) {
      p.t += dt;
      if (p.t > p.life || p.y > H + 20) continue;
      song++;
      p.vy = (p.vy + 900 * dt) * 0.985;
      p.vx *= 0.985;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += p.vr * dt;
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.r);
      c.globalAlpha = Math.max(0, Math.min(1, (p.life - p.t) / 0.4));
      c.scale(1, Math.cos(p.t * 9 + p.w));
      c.fillStyle = p.col;
      c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      c.restore();
    }
    if (song) requestAnimationFrame(f);
    else c.clearRect(0, 0, W, H);
  })(last);
}
