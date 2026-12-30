// Gerado por construir.mjs. Guarda o aplicativo para uso sem internet.
const VERSAO = 'locacao-f52cb818017f';
const ARQUIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icone.svg', 'icone-192.png', 'icone-512.png'];
addEventListener('install', (e) => e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((ks) => Promise.all(ks.filter((k) => k.startsWith('locacao-') && k !== VERSAO).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r ?? fetch(e.request))); });
