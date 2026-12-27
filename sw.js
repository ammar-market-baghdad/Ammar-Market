/* =========================================
   AMMAR MARKET - Service Worker (Network-First for Live Prices)
   ========================================= */

const CACHE_NAME = "ammar-market-v11";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./products.html",
  "./css/style.css",
  "./css/responsive.css",
  "./js/language.js",
  "./js/notes-help.js",
  "./js/main.js",
  "./js/search.js",
  "./js/filters.js",
  "./js/products.js",
  "./assets/logo.png",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // ملفات البيانات (المنتجات وتاريخ التحديث): دائماً من الإنترنت أولاً بدون كاش قديم
  if (url.pathname.includes("/data/")) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" })
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // باقي ملفات الموقع: الإنترنت أولاً ثم الكاش عند انقطاع الإنترنت
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && url.origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
