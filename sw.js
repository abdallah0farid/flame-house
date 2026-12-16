/* ============================================================================
   FLAME HOUSE — service worker (add to home screen / offline shell)
   ----------------------------------------------------------------------------
   الصفحات والملفات بتتجاب من الشبكة الأول، فالتعديلات بتوصل على طول.
   الصور والخطوط بتتجاب من الكاش عشان الموقع يفتح بسرعة ومن غير نت.
   Pages and code are network-first so a new deploy shows up immediately;
   images and fonts are cache-first so the site opens fast and works offline.
   ========================================================================== */
const CACHE = 'flame-house-v1';

const SHELL = [
  './',
  'index.html',
  'orders.html',
  'reserve.html',
  'manifest.json',
  'assets/css/fonts.css',
  'assets/css/styles.css',
  'assets/css/orders.css',
  'assets/js/data.js',
  'assets/js/overrides.js',
  'assets/js/seo.js',
  'assets/js/app.js',
  'assets/js/order-form.js',
  'assets/img/favicon.svg',
  'assets/img/icon-192.png',
  'assets/img/icon-512.png',
  'assets/img/hero-shawarma.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function put(req, res) {
  if (!res || !res.ok || res.type === 'opaque') return res;
  const copy = res.clone();
  caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  /* pages: network first, cache as the fallback */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((r) => put(req, r)).catch(() =>
        caches.match(req).then((m) => m || caches.match('index.html') || caches.match('./'))
      )
    );
    return;
  }

  /* code: network first so a deploy lands straight away */
  if (req.destination === 'script' || req.destination === 'style' || req.destination === 'document') {
    e.respondWith(
      fetch(req).then((r) => put(req, r)).catch(() => caches.match(req))
    );
    return;
  }

  /* images, fonts, everything else: cache first */
  e.respondWith(
    caches.match(req).then((m) => m || fetch(req).then((r) => put(req, r)))
  );
});
