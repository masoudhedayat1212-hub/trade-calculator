const cacheName = 'trade-calculator-shell-v6';
const assets = ['index.html', 'install.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const urls = assets.map(path => new URL(path, self.registration.scope).href);
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(urls.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if ((key.startsWith('trade-calculator-shell-') || key === 'capital-planner-offline-v1') && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  url.search = '';
  const shell = req.mode === 'navigate' && (url.href === self.registration.scope || url.href === urls[0]);
  if (req.method !== 'GET' || (!shell && !urls.includes(url.href))) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(shell ? urls[0] : url.href) || fetch(req);
  })());
});
