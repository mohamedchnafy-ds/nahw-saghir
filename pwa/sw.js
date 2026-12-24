/* sw.js — service worker de Nahw Saghîr (généré par tools/build_pwa.py).
   - Polices et icônes : cache d'abord, elles ne changent pas.
   - Le reste : réseau d'abord (les nouvelles leçons arrivent dès qu'on est en ligne), cache en
     secours hors ligne, ou si le réseau ne répond pas en 4 secondes. */
const VERSION = '__VERSION__';
const CACHE = 'nahw-' + VERSION;
const FILES = __FILES__;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('nahw-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const fromCache = req => caches.match(req, {ignoreSearch: true})
  .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));

function fromNetwork(req) {
  return fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  if (/\/(fonts|icons)\//.test(req.url)) {
    e.respondWith(fromCache(req).then(hit => hit || fromNetwork(req)));
    return;
  }
  const net = fromNetwork(req);
  const slow = new Promise(ok => setTimeout(ok, 4000)).then(() => fromCache(req)).then(hit => hit || net);
  e.respondWith(Promise.race([net, slow]).catch(() => fromCache(req)).then(res => res || Response.error()));
});
