// Garde le jeu dans le téléphone : après une première visite, il s'ouvre même si le réseau est mauvais ou bloqué.
const V = '85356946', CACHE = 'tournee-' + V, FICHIERS = ['./', 'game.js?v=' + V, 'font.woff2', 'app.webmanifest', 'icone-180.png', 'icone-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => f === './' ? new Request(f, { cache: 'reload' }) : f)))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('tournee-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  // La page : toujours la plus récente, sauf si le réseau ne répond pas en 4 secondes. Le reste : d'abord la copie du téléphone.
  if (q.mode === 'navigate') e.respondWith((async () => { const net = fetch(q).then(r => { if (!r.ok) throw r; return r; }), garde = await caches.match('./'); if (!garde) return net; return Promise.race([net.catch(() => garde), new Promise(r => setTimeout(() => r(garde), 4000))]); })());
  else e.respondWith(caches.match(q).then(r => r || fetch(q)));
});
