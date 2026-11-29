const CACHE_NAME = 'kiwify-pwa-v28';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/app.js',
  './js/supabase-cloud.js',
  './js/pet.js',
  './css/theme.css',
  './css/polish.css',
  './css/skin.css',
  './css/calm.css',
  './css/edit.css',
  './js/fx.js',
  './js/chat.js',
  './css/chat.css',
  './icons/logo.png',
  './icons/pet.png',
  './icons/pet2.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

// Network-first: selalu ambil versi terbaru dari server, cache hanya cadangan saat offline.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.pathname.includes('/api/') || url.hostname.includes('supabase')) return;
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const peerId = (event.notification.data && event.notification.data.peerId) || '';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ('focus' in client) {
          client.focus();
          client.postMessage({ type: 'OPEN_CHAT', peerId });
          return;
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('./' + (peerId ? '?chat=' + encodeURIComponent(peerId) : ''));
      }
    })
  );
});
