// Fa funzionare l'app anche senza internet
const CACHE = 'coinquilini-v3';
const FILE = ['./', './index.html', './manifest.webmanifest', './firebase-config.js', './icona-192.png', './icona-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Solo i file dell'app: il database e gli accessi (Firebase) passano direttamente
  if (new URL(e.request.url).origin !== self.location.origin) return;
  // Prima prova la rete (così arrivano gli aggiornamenti), se manca usa la copia salvata
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); if (r.ok) caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
