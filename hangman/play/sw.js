// Offline play for the public web version. scripts/hosted.cjs fills in the cache name (it changes
// with every build) and the file list. Only Hangman's own caches are touched: other Zebra Rocket
// apps share this address.
const CACHE = 'hangman-674b5d4e70a3-c7541360';
const FILES = ["./","app.css","app.js","favicon.svg","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","manifest.webmanifest","words.js"];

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
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('hangman-') && k !== CACHE).map((k) => caches.delete(k))))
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
