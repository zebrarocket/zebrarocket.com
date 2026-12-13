// The web version without a network: for the public web version. scripts/hosted.cjs fills in the cache name (it changes
// with every build) and the file list. Only TimeVault's own caches are touched: other Zebra Rocket
// apps share this address.
const CACHE = 'timevault-1dbb358adb3e-59bc8ec1';
const FILES = ["./","card/","app.css","app.js","card/card.css","card/card.js","card/index.html","favicon.svg","icon-192.png","icon-512.png","index.html","manifest.webmanifest","theme-boot.js"];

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
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('timevault-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // The network first, so a new version is used as soon as it is online; the copy when there is none.
  e.respondWith(
    fetch(e.request).catch(() =>
      caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((hit) => hit || Response.error()),
    ),
  );
});
