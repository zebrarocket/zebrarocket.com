// Offline use of the public web version (made by common-web/hosted.cjs). Other Zebra Rocket apps share this
// address, so only this app's own copies are touched.
const CACHE = 'chess-36ec936577ae-fc820eda';
const FILES = ["./","app.css","app.js","engine.js","favicon.svg","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","manifest.webmanifest","puzzles/b-attack.txt","puzzles/b-balestra.txt","puzzles/b-boden.txt","puzzles/b-clearance.txt","puzzles/b-decoy.txt","puzzles/b-defence.txt","puzzles/b-defender.txt","puzzles/b-deflection.txt","puzzles/b-discheck.txt","puzzles/b-discovered.txt","puzzles/b-double.txt","puzzles/b-endgame.txt","puzzles/b-f7.txt","puzzles/b-fork.txt","puzzles/b-greek.txt","puzzles/b-hanging.txt","puzzles/b-interference.txt","puzzles/b-intermezzo.txt","puzzles/b-mate.txt","puzzles/b-morphy.txt","puzzles/b-opening.txt","puzzles/b-opposite.txt","puzzles/b-pin.txt","puzzles/b-sac.txt","puzzles/b-skewer.txt","puzzles/b-trap.txt","puzzles/b-twobishops.txt","puzzles/index.json","puzzles/k-castling.txt","puzzles/k-defence.txt","puzzles/k-discovered.txt","puzzles/k-endgame.txt","puzzles/k-fork.txt","puzzles/k-minorend.txt","puzzles/k-quiet.txt","puzzles/k-rookend.txt","puzzles/k-trap.txt","puzzles/k-zugzwang.txt","puzzles/n-attack.txt","puzzles/n-clearance.txt","puzzles/n-corner.txt","puzzles/n-decoy.txt","puzzles/n-defence.txt","puzzles/n-defender.txt","puzzles/n-deflection.txt","puzzles/n-discheck.txt","puzzles/n-discovered.txt","puzzles/n-double.txt","puzzles/n-endgame.txt","puzzles/n-f7.txt","puzzles/n-fork.txt","puzzles/n-hanging.txt","puzzles/n-interference.txt","puzzles/n-intermezzo.txt","puzzles/n-mate.txt","puzzles/n-opening.txt","puzzles/n-sac.txt","puzzles/n-smothered.txt","puzzles/n-trap.txt","puzzles/p-advanced.txt","puzzles/p-breakthrough.txt","puzzles/p-clearance.txt","puzzles/p-decoy.txt","puzzles/p-defence.txt","puzzles/p-deflection.txt","puzzles/p-discheck.txt","puzzles/p-discovered.txt","puzzles/p-double.txt","puzzles/p-enpassant.txt","puzzles/p-fork.txt","puzzles/p-interference.txt","puzzles/p-intermezzo.txt","puzzles/p-mate.txt","puzzles/p-promotion.txt","puzzles/p-quiet.txt","puzzles/p-race.txt","puzzles/p-rookend.txt","puzzles/p-trap.txt","puzzles/p-under.txt","puzzles/p-zugzwang.txt","puzzles/q-anastasia.txt","puzzles/q-attack.txt","puzzles/q-attraction.txt","puzzles/q-backrank.txt","puzzles/q-clearance.txt","puzzles/q-defence.txt","puzzles/q-defender.txt","puzzles/q-deflection.txt","puzzles/q-discovered.txt","puzzles/q-double.txt","puzzles/q-dovetail.txt","puzzles/q-endgame.txt","puzzles/q-epaulette.txt","puzzles/q-f7.txt","puzzles/q-fork.txt","puzzles/q-hanging.txt","puzzles/q-interference.txt","puzzles/q-intermezzo.txt","puzzles/q-mate1.txt","puzzles/q-mate2.txt","puzzles/q-mate3.txt","puzzles/q-opening.txt","puzzles/q-pin.txt","puzzles/q-queenrook.txt","puzzles/q-queenside.txt","puzzles/q-quiet.txt","puzzles/q-sac.txt","puzzles/q-skewer.txt","puzzles/q-trap.txt","puzzles/q-triangle.txt","puzzles/q-xray.txt","puzzles/r-advanced.txt","puzzles/r-anastasia.txt","puzzles/r-arabian.txt","puzzles/r-attack.txt","puzzles/r-attraction.txt","puzzles/r-backrank.txt","puzzles/r-clearance.txt","puzzles/r-defence.txt","puzzles/r-defender.txt","puzzles/r-deflection.txt","puzzles/r-discheck.txt","puzzles/r-discovered.txt","puzzles/r-double.txt","puzzles/r-endgame.txt","puzzles/r-epaulette.txt","puzzles/r-fork.txt","puzzles/r-hanging.txt","puzzles/r-hook.txt","puzzles/r-interference.txt","puzzles/r-intermezzo.txt","puzzles/r-killbox.txt","puzzles/r-lucena.txt","puzzles/r-mate1.txt","puzzles/r-mate2.txt","puzzles/r-mate3.txt","puzzles/r-opera.txt","puzzles/r-pillsbury.txt","puzzles/r-pin.txt","puzzles/r-queenrook.txt","puzzles/r-queenside.txt","puzzles/r-quiet.txt","puzzles/r-sac.txt","puzzles/r-seventh.txt","puzzles/r-skewer.txt","puzzles/r-trap.txt","puzzles/r-vukovic.txt","puzzles/r-xray.txt","puzzles/r-zugzwang.txt"];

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
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('chess-') && k !== CACHE).map((k) => caches.delete(k))))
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
