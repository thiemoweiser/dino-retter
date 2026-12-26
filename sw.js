const CACHE_NAME = "dino-retter-v10";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=10",
  "./app.js?v=10",
  "./manifest.json?v=10",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./audio/m-klo-prompt.m4a?v9",
  "./audio/m-klo-alert.m4a?v9",
  "./audio/m-klo-done.m4a?v9",
  "./audio/m-umziehen-prompt.m4a?v9",
  "./audio/m-umziehen-alert.m4a?v9",
  "./audio/m-umziehen-done.m4a?v9",
  "./audio/m-fruehstueck-prompt.m4a?v9",
  "./audio/m-fruehstueck-alert.m4a?v9",
  "./audio/m-fruehstueck-done.m4a?v9",
  "./audio/m-zaehne-prompt.m4a?v9",
  "./audio/m-zaehne-alert.m4a?v9",
  "./audio/m-zaehne-done.m4a?v9",
  "./audio/m-haare-prompt.m4a?v9",
  "./audio/m-haare-alert.m4a?v9",
  "./audio/m-haare-done.m4a?v9",
  "./audio/m-kita-prompt.m4a?v9",
  "./audio/m-kita-alert.m4a?v9",
  "./audio/m-kita-done.m4a?v9",
  "./audio/e-aufraeumen-prompt.m4a?v9",
  "./audio/e-aufraeumen-alert.m4a?v9",
  "./audio/e-aufraeumen-done.m4a?v9",
  "./audio/e-klo-prompt.m4a?v9",
  "./audio/e-klo-alert.m4a?v9",
  "./audio/e-klo-done.m4a?v9",
  "./audio/e-schlafanzug-prompt.m4a?v9",
  "./audio/e-schlafanzug-alert.m4a?v9",
  "./audio/e-schlafanzug-done.m4a?v9",
  "./audio/e-zaehne-prompt.m4a?v9",
  "./audio/e-zaehne-alert.m4a?v9",
  "./audio/e-zaehne-done.m4a?v9",
  "./audio/brush-start.m4a?v9",
  "./audio/brush-half.m4a?v9",
  "./audio/morning-finale.m4a?v9",
  "./audio/evening-finale.m4a?v9",
  "./audio/rem-platschi.m4a?v9",
  "./audio/rem-flitzi.m4a?v9",
  "./audio/rem-mampfi.m4a?v9",
  "./audio/rem-funkel.m4a?v9",
  "./audio/rem-wuschel.m4a?v9",
  "./audio/rem-rexi.m4a?v9",
  "./audio/rem-schlummi.m4a?v9",
  "./audio/rem-rumpel.m4a?v9"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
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
  const isAppShell =
    event.request.mode === "navigate" ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith("/");

  if (isAppShell) {
    event.respondWith(
      fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === "basic") {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return resp;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      });
    })
  );
});
