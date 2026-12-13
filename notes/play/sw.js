// Offline use of the public web version (made by common-web/hosted.cjs). Other Zebra Rocket apps share this
// address, so only this app's own copies are touched.
const CACHE = 'notes-1d84f6b8f341-14c8c2df';
const FILES = ["./","app.css","app.js","chunk-2N3LURA3.js","chunk-3VE3B4OY.js","chunk-5ETS42VG.js","chunk-6VKXRUUL.js","chunk-7STHBFFH.js","chunk-AEHV6DQX.js","chunk-DTYSS3PF.js","chunk-HEYNVXH5.js","chunk-K4PEE36Y.js","chunk-M7QPG66L.js","chunk-N6L54ACY.js","chunk-P6BRDVTC.js","chunk-Q5BAPY3X.js","chunk-XP6XTYRV.js","chunk-ZJWA3O65.js","favicon.svg","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","manifest.webmanifest","pdfjs-dist/build/pdf.worker.min.mjs","tesseract/worker.min.js"];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('notes-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || e.request.headers.has('range')) return;
  // The network first, so a new version is used as soon as it is online; the copy when there is none.
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => undefined));
        }
        return res;
      })
      .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((hit) => hit || Response.error())),
  );
});
