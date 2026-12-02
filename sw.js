// Service worker: rete prima, cache come riserva.
// Così la pagina mostra sempre il piano più aggiornato, ma funziona anche offline.
const CACHE = 'piano-studi-v27';
const FILE = [
  './',
  'index.html',
  'style.css',
  'app.js',
  'scheduler.js',
  'sync.js',
  'quiz.html',
  'quiz/quiz.css',
  'quiz/app.js',
  'quiz/lib.js',
  'vendor/katex/katex.min.css',
  'vendor/katex/katex.min.js',
  'vendor/katex/auto-render.min.js',
  'sessioni.js',
  'sessioni/indice.json',
  'quiz/banche.json',
  'quiz/conteggi.json',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/apple-touch-icon.png',
];
// Se la rete non risponde entro questo tempo e c'è una copia salvata, si usa quella.
const ATTESA_RETE_MS = 4000;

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
  const dallaRete = fetch(req).then((risposta) => {
    if (risposta.status === 200 && risposta.type === 'basic') {
      const copia = risposta.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copia)));
    }
    return risposta;
  });
  const dallaCache = () => caches.match(req, { ignoreSearch: true });
  // Rete prima; con una connessione lenta, dopo qualche secondo la copia salvata.
  const lenta = new Promise((ok) => setTimeout(ok, ATTESA_RETE_MS)).then(dallaCache);
  e.respondWith(
    Promise.race([dallaRete, lenta.then((r) => r || dallaRete)])
      .catch(() => dallaCache().then((r) => r || caches.match('./'))),
  );
});
