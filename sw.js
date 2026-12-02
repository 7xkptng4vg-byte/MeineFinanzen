const CACHE = 'meinfinanz-v2-cache-1';
const INDEX = new URL(
  './index.html',
  self.registration.scope
).href;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll([INDEX]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;

  e.respondWith(
    fetch(e.request).catch(() =>
      caches.open(CACHE)
        .then(c => c.match(INDEX))
    )
  );
});
