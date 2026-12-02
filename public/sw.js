const CACHE_NAME = 'axate-network-demo-v4';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/real-publishers/index.html',
  '/real-publishers.webmanifest',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icons/apple-touch-icon.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Video playback and seeking depend on partial responses from the host.
  if (request.destination === 'video' || url.pathname.endsWith('.mp4')) return;
  // Editorial pages and APIs must never enter the reader's offline cache.
  if (/^\/(admin|api|preview|_next)(\/|$)/.test(url.pathname)) return;

  // These URLs contain content hashes, so a cached response stays valid.
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/images/optimized/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async cache => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      })
    );
    return;
  }

  if (request.mode === 'navigate') {
    const page = {
      '/': '/index.html',
      '/index.html': '/index.html',
      '/real-publishers': '/real-publishers/index.html',
      '/real-publishers/': '/real-publishers/index.html',
      '/real-publishers/index.html': '/real-publishers/index.html',
    }[url.pathname];
    if (!page) return;
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(page, copy)));
          }
          return response;
        })
        .catch(() => caches.match(page))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      const network = fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
      return cached || network;
    })
  );
});
