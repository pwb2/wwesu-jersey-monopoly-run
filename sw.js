const CACHE_NAME = 'offline-cache-v1';
const OFFLINE_URL = '/index.html';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.add(OFFLINE_URL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate' || event.request.url.endsWith('/index.html') || event.request.url.endsWith('.png')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          // Optionally update the cache with the latest version
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(OFFLINE_URL, responseClone));
          return response;
        })
        .catch(() => caches.match(OFFLINE_URL))
    );
  }
});