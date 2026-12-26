const CACHE_NAME = "dino-retter-v7";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=7",
  "./app.js?v=7",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./audio/m-klo-prompt.mp3?v5",
  "./audio/m-klo-alert.mp3?v5",
  "./audio/m-klo-done.mp3?v5",
  "./audio/m-umziehen-prompt.mp3?v5",
  "./audio/m-umziehen-alert.mp3?v5",
  "./audio/m-umziehen-done.mp3?v5",
  "./audio/m-fruehstueck-prompt.mp3?v5",
  "./audio/m-fruehstueck-alert.mp3?v5",
  "./audio/m-fruehstueck-done.mp3?v5",
  "./audio/m-zaehne-prompt.mp3?v5",
  "./audio/m-zaehne-alert.mp3?v5",
  "./audio/m-zaehne-done.mp3?v5",
  "./audio/m-haare-prompt.mp3?v5",
  "./audio/m-haare-alert.mp3?v5",
  "./audio/m-haare-done.mp3?v5",
  "./audio/m-kita-prompt.mp3?v5",
  "./audio/m-kita-alert.mp3?v5",
  "./audio/m-kita-done.mp3?v5",
  "./audio/e-klo-prompt.mp3?v5",
  "./audio/e-klo-alert.mp3?v5",
  "./audio/e-klo-done.mp3?v5",
  "./audio/e-schlafanzug-prompt.mp3?v5",
  "./audio/e-schlafanzug-alert.mp3?v5",
  "./audio/e-schlafanzug-done.mp3?v5",
  "./audio/e-zaehne-prompt.mp3?v5",
  "./audio/e-zaehne-alert.mp3?v5",
  "./audio/e-zaehne-done.mp3?v5",
  "./audio/brush-start.mp3?v5",
  "./audio/brush-half.mp3?v5",
  "./audio/morning-finale.mp3?v5",
  "./audio/evening-finale.mp3?v5",
  "./audio/rem-platschi.mp3?v5",
  "./audio/rem-flitzi.mp3?v5",
  "./audio/rem-mampfi.mp3?v5",
  "./audio/rem-funkel.mp3?v5",
  "./audio/rem-wuschel.mp3?v5",
  "./audio/rem-rexi.mp3?v5",
  "./audio/rem-schlummi.mp3?v5"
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
