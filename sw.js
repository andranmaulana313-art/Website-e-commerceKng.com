// ===== NEXSHOP SERVICE WORKER =====
const CACHE_NAME = 'nexshop-v1.0.0';
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/main.css',
  './js/data.js',
  './js/app.js',
  './js/sw-register.js',
  './manifest.json',
  'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap',
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js'
];

// Install: cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate: clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: cache-first for static, network-first for API
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Cache images from Unsplash
  if (url.hostname === 'images.unsplash.com') {
    event.respondWith(
      caches.open('nexshop-images').then(cache =>
        cache.match(event.request).then(cached => {
          if (cached) return cached;
          return fetch(event.request).then(response => {
            if (response.ok) cache.put(event.request, response.clone());
            return response;
          }).catch(() => new Response('', { status: 408 }));
        })
      )
    );
    return;
  }

  // Network first for external resources
  if (!url.origin.includes(self.location.origin)) {
    event.respondWith(
      fetch(event.request)
        .then(res => { if (res.ok) { caches.open(CACHE_NAME).then(c => c.put(event.request, res.clone())); } return res; })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache first for local assets
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        // Offline fallback page
        if (event.request.mode === 'navigate') {
          return new Response(`<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NexShop - Offline</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#F7F8FC;text-align:center;padding:20px}.container{max-width:400px}.icon{font-size:5rem;margin-bottom:20px}h1{font-size:1.5rem;color:#1A1B2E;margin-bottom:10px}p{color:#6B7280;margin-bottom:20px}button{padding:12px 24px;background:#6C63FF;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:1rem}</style></head><body><div class="container"><div class="icon">📡</div><h1>Tidak Ada Koneksi</h1><p>Periksa koneksi internet Anda dan coba lagi.</p><button onclick="window.location.reload()">Coba Lagi</button></div></body></html>`,
            { status: 200, headers: { 'Content-Type': 'text/html' } });
        }
      });
    })
  );
});

// Message: skip waiting
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
