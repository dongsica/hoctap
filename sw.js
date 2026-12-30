// Ưu tiên mạng để luôn có bản mới; mất mạng thì dùng bản đã lưu.
const KHO = 'on-bai-48-2b0ca5a5ef';
const TEP = ["./","./index.html","./mam.js","./mam.css","./manifest.webmanifest","./assets/hinh.bin","./assets/anh.bin","./assets/icons/mam.svg","./assets/icons/apple-touch-icon.png","./assets/icons/icon-192.png","./assets/icons/icon-512.png","./assets/icons/maskable.png","./assets/icons/favicon.png","./data/toan/lop-1.json","./data/toan/lop-2.json","./data/toan/lop-3.json","./data/toan/lop-4.json","./data/toan/lop-5.json","./data/tieng-viet/lop-1.json","./data/tieng-viet/lop-2.json","./data/tieng-viet/lop-3.json","./data/tieng-viet/lop-4.json","./data/tieng-viet/lop-5.json","./data/tieng-anh/lop-1.json","./data/tieng-anh/lop-2.json","./data/tieng-anh/lop-3.json","./data/tieng-anh/lop-4.json","./data/tieng-anh/lop-5.json","./data/nhan-biet.json"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(KHO).then(c => Promise.all(TEP.map(t => c.add(t).catch(e => { if (!t.startsWith('./data/') && !t.endsWith('.bin')) throw e; })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ds => Promise.all(ds.filter(k => (k.startsWith('on-bai-') && k !== KHO) || k === 'anh-nhan-biet').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Font Roboto không đổi nội dung theo địa chỉ, nên lấy bản đã lưu trước.
const FONT = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method === 'GET' && FONT.includes(url.origin)) {
    e.respondWith(caches.match(e.request).then(cu => cu || fetch(e.request).then(tl => {
      if (tl.ok) {
        const ban = tl.clone();
        e.waitUntil(caches.open(KHO).then(c => c.put(e.request, ban)));
      }
      return tl;
    })));
    return;
  }
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Kho đổi phiên bản theo nội dung. Không tải lại hai gói ảnh mỗi lần mở.
  if (/\/assets\/(anh|hinh)\.bin$/.test(url.pathname)) {
    e.respondWith(caches.open(KHO).then(async cache => {
      const cu = await cache.match(e.request);
      if (cu) return cu;
      const r = await fetch(e.request);
      if (r.ok) await cache.put(e.request,r.clone()).catch(() => {});
      return r;
    }));
    return;
  }
  e.respondWith(fetch(e.request)
    .then(tl => {
      if (tl.ok) {
        const ban = tl.clone();
        e.waitUntil(caches.open(KHO).then(c => c.put(e.request, ban)));
      }
      if (tl.status >= 500) return caches.match(e.request).then(cu => cu || tl);
      return tl;
    })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(tl => tl || Response.error())));
});
