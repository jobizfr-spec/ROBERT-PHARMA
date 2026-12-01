// Changez le numéro de version à chaque mise à jour de l'application
importScripts('config.js');
const C = 'robert-pharma-v1';
const A = ['./', 'index.html', 'config.js', 'manifest.webmanifest'];
// Logos en ligne : mis en cache pour rester visibles hors connexion
const EXT = [CFG.logo, CFG.icon192, CFG.icon512].filter(u => /^https?:/.test(u || ''));

self.addEventListener('install', e => e.waitUntil(
  caches.open(C).then(async c => {
    await c.addAll(A);
    await Promise.all(EXT.map(u => fetch(u, { mode: 'no-cors' }).then(r => c.put(u, r)).catch(() => {})));
  }).then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))
    .then(() => self.clients.claim())
));

// Réseau d'abord (mises à jour automatiques), cache si hors ligne
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(n => {
      const copy = n.clone();
      caches.open(C).then(c => c.put(e.request, copy));
      return n;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
