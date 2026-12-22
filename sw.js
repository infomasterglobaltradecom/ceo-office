const CACHE = 'office-v15';
const SHELL = ['./', 'index.html', 'assets/styles.css?v=4', 'assets/app.js?v=4', 'assets/supabase.js', 'icons/favicon.svg',
  'assets/fonts/plex-ar-400.woff2', 'assets/fonts/plex-ar-500.woff2', 'assets/fonts/plex-ar-600.woff2', 'assets/fonts/kufi-ar-500.woff2', 'assets/fonts/kufi-ar-700.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/fonts/') || u.pathname.includes('/icons/')) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return res; })));
    return;
  }
  e.respondWith(fetch(e.request).then((res) => { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return res; }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))));
});
