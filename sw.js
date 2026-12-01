// Service worker: rete prima, cache come riserva.
// Così la pagina mostra sempre il piano più aggiornato, ma funziona anche offline.
const CACHE = 'piano-studi-v12';
const FILE = [
  './',
  'index.html',
  'style.css',
  'app.js',
  'scheduler.js',
  'sync.js',
  'piano.json',
  'manifest.webmanifest',
  'icons/icon.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((chiavi) => Promise.all(chiavi.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then((risposta) => {
        if (risposta.status === 200 && risposta.type === 'basic') {
          const copia = risposta.clone();
          e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copia)));
        }
        return risposta;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./'))),
  );
});
