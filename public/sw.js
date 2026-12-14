const CACHE_PREFIX = 'jlm-pwa-';
const CACHE_NAME = CACHE_PREFIX + 'v2';
const SCOPE = new URL(self.registration.scope);
const INDEX = new URL('index.html', SCOPE).href;
const CORE = ['manifest.json', 'icon.svg'].map((name) => new URL(name, SCOPE).href);
const assetRoot = new URL('assets/', SCOPE).pathname;
const isAsset = (url) =>
  url.origin === SCOPE.origin &&
  url.pathname.startsWith(assetRoot) &&
  /\.(?:js|css|svg|png|webp|woff2)$/.test(url.pathname);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const index = await fetch(INDEX, { cache: 'reload' });
    if (!index.ok || !index.headers.get('content-type')?.includes('text/html')) {
      throw new Error('Offline app shell was not available');
    }
    const html = await index.clone().text();
    const assets = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
      .map(([, path]) => new URL(path, INDEX))
      .filter(isAsset)
      .map((url) => url.href);
    await cache.addAll([...new Set([...CORE, ...assets])]);
    await cache.put(INDEX, index);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.status < 500) return response;
      } catch { /* Use the installed shell on a disconnected visit. */ }
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(INDEX)) ?? Response.error();
    })());
  } else if (isAsset(url) || CORE.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const hit = await cache.match(request);
      if (hit) return hit;
      const response = await fetch(request);
      if (response.ok && response.type !== 'opaque' &&
          !response.headers.get('content-type')?.includes('text/html')) {
        try { await cache.put(request, response.clone()); } catch { /* Quota must not break online loading. */ }
      }
      return response;
    })());
  }
});
