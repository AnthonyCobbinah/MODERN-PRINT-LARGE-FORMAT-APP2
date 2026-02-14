const CACHE_NAME = 'modern-print-v4';
const ASSETS = [
  '/', '/index.html', '/manifest.json', '/logo.png',
  'https://unpkg.com/dexie/dist/dexie.js',
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js'
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));