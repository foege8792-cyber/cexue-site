const CACHE_NAME = 'cexue-offline-v5';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css?v=20261229-python-practice2',
  './knowledge.js?v=20261229-python-practice2',
  './questions.js?v=20261216-q3',
  './questions-extra.js?v=20261216-q3',
  './questions-new.js?v=20261216-q3',
  './questions-coverage.js?v=20261216-q3',
  './questions-mysql.js?v=20261221-lowercase',
  './python-questions.js?v=20261229',
  './python-practice.js?v=20261229',
  './app.js?v=20261229-python-practice2'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL.map(path => new Request(new URL(path, self.registration.scope))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('cexue-offline-') && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      if (request.mode === 'navigate') {
        const fallback = await cache.match(new URL('./index.html', self.registration.scope));
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});


