// Service worker mínimo: hace que Chrome trate la página como app instalable.
// No guarda nada en caché, así siempre carga la última versión del mapa y de tu código.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
