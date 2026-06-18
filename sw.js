/* Minimal offline support — network-first, no install precache.
 *
 * Deliberately NO cache.addAll() on install: precaching the app shell is what
 * pins stale assets and causes the classic "my edit won't show up" SW deadlock.
 * Instead we cache responses as they're fetched and fall back to that cache only
 * when the network is unavailable. Online = always fresh; offline = last-seen.
 */
const CACHE = 'streaks-runtime';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const sameOrigin = new URL(e.request.url).origin === location.origin;

  if (sameOrigin) {
    // Network-first: serve fresh, refresh the cache, fall back to cache offline.
    e.respondWith(
      fetch(e.request)
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
          return res;
        })
        .catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Cross-origin (icon font CDN): cache-first for speed/offline.
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }))
  );
});
