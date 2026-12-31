
const CACHE = 'fidgem-a52b1a6d9cd3';
const FILES = ["./","assets/index-CI2yBClA.js","assets/index-DuxqCbGO.css","assets/worker-BquLo9Q9.js","index.html","icon-192.png","icon-512.png","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => /^(fidgem|puzzles)-/.test(k) && k !== CACHE).map((k) => caches.delete(k)))));
});
// Pages come from the network first, so updates arrive at once, and from the
// cache when offline. Built assets are named after their contents, so a cached
// one is never out of date and need not wait for the network.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const cached = () => caches.match(e.request, { ignoreSearch: true, ignoreVary: true });
  if (new URL(e.request.url).pathname.includes('/assets/')) {
    e.respondWith(cached().then((hit) => hit || fetch(e.request)));
    return;
  }
  e.respondWith(fetch(e.request).catch(() => cached().then((hit) => hit || Response.error())));
});
