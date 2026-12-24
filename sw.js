const V = 18; // the same number as ?v= in index.html
const CACHE = 'office-v' + V;
const SHELL = ['./', 'index.html', 'assets/styles.css?v=' + V, 'assets/app.js?v=' + V, 'assets/supabase.js', 'icons/favicon.svg',
  'assets/fonts/plex-ar-400.woff2', 'assets/fonts/plex-ar-500.woff2', 'assets/fonts/plex-ar-600.woff2', 'assets/fonts/kufi-ar-500.woff2', 'assets/fonts/kufi-ar-700.woff2'];
const keep = (req, res) => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); } return res; };
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/fonts/') || u.pathname.includes('/icons/')) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => keep(e.request, res))));
    return;
  }
  // the network first, so an update shows at once; offline, the saved copy. Only a page load may fall back to the app shell.
  e.respondWith(fetch(e.request).then((res) => keep(e.request, res)).catch(() => caches.match(e.request).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
