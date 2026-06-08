const CACHE_NAME = 'partners-v1';
const assets = [
  '/',
  '/index.html',
  '/manifest.json'
];

// 설치 이벤트
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// 활성화 이벤트
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

// 데이터 페치 이벤트 (오프라인 작동 지원)
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cachedResponse => {
      return cachedResponse || fetch(e.request);
    })
  );
});