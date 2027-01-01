const V = '28', C = 'turbo-chile-' + V, L = 'turbo-chile-letras';
const MOTOR = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const F = ['./', 'turbo-chile.js?v=' + V, 'estilo.css?v=' + V, 'logo.svg?v=' + V, 'icono.png?v=' + V, 'app.webmanifest?v=' + V];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll([...F.map(u => new Request(u, { cache: 'reload' })), new Request(MOTOR, { mode: 'cors' })]))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('turbo-chile-') && n !== C && n !== L).map(n => caches.delete(n)))).then(() => clients.claim())));
const guardado = (q, n, o) => caches.open(n).then(c => c.match(q, { ignoreVary: true }).then(r => r || fetch(q, o).then(r => { if (r.ok) c.put(q, r.clone()); return r; })));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
  if (q.mode === 'navigate') { if (u.href.split(/[?#]/)[0].replace(/index\.html$/, '') !== self.registration.scope) return;
    const red = fetch(q); red.catch(() => {});
    e.respondWith(Promise.race([red, new Promise((_, no) => setTimeout(no, 4000))]).catch(() => caches.match('./', { cacheName: C }).then(r => r || red))); return; }
  if (u.href === MOTOR) e.respondWith(guardado(MOTOR, C, { mode: 'cors' }));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(guardado(u.href, L, { mode: 'cors' }));
  else if (u.href.startsWith(self.registration.scope) && u.searchParams.get('v') === V) e.respondWith(guardado(q, C));
});
