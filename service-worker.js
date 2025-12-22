const CACHE_NAME = 'comandante-v1';
const urlsToCache = [
  './',
  './index.html',
  './admin.html',
  './manifest.json'
];

// Instalação do Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Estratégia de Cache: Network First (Tenta internet, se falhar, tenta cache)
// Isso é vital para o Firebase não mostrar dados velhos.
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});