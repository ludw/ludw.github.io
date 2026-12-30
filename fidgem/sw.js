
const CACHE = 'fidgem-1d011caec792';
const FILES = ["./","assets/index-7Tut4v6o.js","assets/index-DCT4oyrC.css","assets/worker-BquLo9Q9.js","index.html","icon-192.png","icon-512.png","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => /^(fidgem|puzzles)-/.test(k) && k !== CACHE).map((k) => caches.delete(k)))));
});
// Network first so updates arrive at once; the cache covers being offline.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() =>
    caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || Response.error())));
});
