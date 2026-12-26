/* =========================================
   AMMAR MARKET - Service Worker (PWA)
   ========================================= */

const CACHE_NAME = "ammar-market-v4";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./products.html",
  "./manifest.json",
  "./css/style.css",
  "./css/responsive.css",
  "./js/language.js",
  "./js/notes-help.js",
  "./js/search.js",
  "./js/filters.js",
  "./js/main.js",
  "./js/products.js",
  "./assets/logo.png",
  "./assets/favicon.png",
  "./assets/apple-touch-icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // ملفات البيانات (الأسعار): الشبكة أولاً لضمان أحدث الأسعار دائماً
  if (url.pathname.includes("/data/")) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // الملفات الثابتة: من الكاش أولاً لسرعة فائقة، ثم التحديث من الشبكة
  event.respondWith(
    caches.match(request).then((cached) => {
      return (
        cached ||
        fetch(request).then((response) => {
          if (response && response.status === 200 && url.origin === self.location.origin) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
      );
    })
  );
});
