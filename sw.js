/* Cartella clinica: la pagina si apre come app. La pagina si prende sempre dalla rete se c'è (così ogni nuova versione
 * arriva subito) e dalla memoria del telefono se la rete manca; i file dell'OCR e di opencv, grandi, si tengono in memoria.
 * I dati sanitari non passano mai di qui: arrivano da Google Drive, che non viene messo in memoria. */
const CACHE = 'cartella-clinica-v2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './manifest.json', './icona-192.png']))); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;          // Google Drive e Google: mai in memoria
  if (u.pathname.includes('/ocr/') || u.pathname.includes('/cv/')){     // OCR e lettura delle foto: file grandi che non cambiano
    e.respondWith(caches.open(CACHE).then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
    return;
  }
  // cache: 'no-cache' = chiede sempre a GitHub se la pagina è cambiata (altrimenti il browser può tenere la vecchia fino a 10 minuti)
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok){ const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
