/* 멍게의 바카라 — 오프라인 캐시
   앱 셸 전체가 index.html 한 파일에 들어 있어 캐시 하나면 오프라인에서도 실행된다.
   문서 요청은 네트워크 우선(업데이트 반영), 실패하면 캐시 → 오프라인에서도 뜬다. */
const CACHE = 'mungge-baccarat-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './dealer.webp',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon-180.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fromCache(request) {
  return caches.match(request, { ignoreSearch: true })
    .then(hit => hit || caches.match('./index.html'));
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }

  // 문서(앱 화면)는 네트워크 우선 → 온라인일 때 항상 최신, 오프라인이면 캐시
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => {});
          return response;
        })
        .catch(() => fromCache(request))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // 그 밖의 정적 파일은 캐시 우선 (오프라인 즉시 실행)
  event.respondWith(
    fromCache(request).then(hit => {
      if (hit) return hit;
      return fetch(request).then(response => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => {});
        }
        return response;
      });
    })
  );
});
