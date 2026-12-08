const V = 'powstania-v2';
const FILES = ['./', 'index.html', 'manifest.json', "icons/apple-180.png","icons/fg-432.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","js/app.js","js/art.js","js/battle.js","js/bview.js","js/c1648.js","js/c1768.js","js/c1794.js","js/c1830.js","js/c1848.js","js/c1863.js","js/c1918pl.js","js/c1918ua.js","js/c1919sl.js","js/c1920ua.js","js/c1943upa.js","js/c1944.js","js/ency.js","js/geo.js","js/i18n.js","js/units.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
